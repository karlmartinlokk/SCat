import { GitHubUser, GitHubUserInstallations, GitHubInstallationRepos, Installation, Repo, User, type GitHubTokens, InstallationRepos } from "../types/types.js"
import { GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET } from "../utils/config.js"

const exchangeCode = async ( code: string ) => {
    const res = await fetch('https://github.com/login/oauth/access_token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ client_id: GITHUB_CLIENT_ID, client_secret: GITHUB_CLIENT_SECRET, code })
    })
    const data = (await res.json()) as GitHubTokens
    if (data.error) throw new Error(data.error_description ?? data.error)

    const { access_token, expires_in, refresh_token } = data
    return { accessToken: access_token, expiresIn: expires_in, refreshToken: refresh_token }
}

const getUser = async (accessToken: string): Promise<User> => {
    const res = await fetch('https://api.github.com/user', {
        method: 'GET',
        headers: { 'Authorization': `Bearer ${accessToken}`, Accept: 'application/json' },
    })
    if (!res.ok) throw new Error("Error fetching user from GitHub")

    const data = (await res.json()) as GitHubUser
    const { login, id, avatar_url, html_url } = data
    return { githubId: id, login, avatarUrl: avatar_url, htmlUrl: html_url }
}

const getUserInstallations = async (accessToken: string): Promise<Installation[]> => {
    const res = await fetch('https://api.github.com/user/installations?per_page=100', {
        method: 'GET',
        headers: { 'Authorization': `Bearer ${accessToken}`, Accept: 'application/vnd.github+json' },
    })
    if (!res.ok) throw new Error("Error fetching user installations from GitHub")

    const data = (await res.json()) as GitHubUserInstallations
    const userInstallations: Installation[] = data.installations.map(install => ({
        githubId: install.id,
        accountName: install.account.login,
        accountType: install.account.type
    }))
    return userInstallations
}

const getInstallationRepos = async (accessToken: string, installationId: number): Promise<Repo[]> => {
    const allRepos = []
    const perPage = 100
    let page = 1

    while (true) {
        const res = await fetch(`https://api.github.com/user/installations/${installationId}/repositories?per_page=${perPage}&page=${page}`, {
            method: 'GET',
            headers: { 'Authorization': `Bearer ${accessToken}`, Accept: 'application/vnd.github+json' },
        })
        if (!res.ok) throw new Error("Error fetching user repos from GitHub")

        const data = (await res.json()) as GitHubInstallationRepos
        const repos = data.repositories
        allRepos.push(...repos)

        if (repos.length < perPage) break // last page

        page++
    }

    const installationRepos: Repo[] = allRepos.map(repo => ({
        githubId: repo.id,
        fullName: repo.full_name
    }))
    return installationRepos
}

const getUserRepos = async (accessToken: string) => {
    const installations = await getUserInstallations(accessToken)

    const userRepos: InstallationRepos[] = await Promise.all(
        installations.map(async install => ({ 
            installation: install,
            repos: await getInstallationRepos(accessToken, install.githubId)
        }))
    )
    return userRepos
}

//TODO refresh token api endpoint

export { exchangeCode, getUser, getUserInstallations, getUserRepos }