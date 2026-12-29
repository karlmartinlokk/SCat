import { GitHubUser, GitHubUserInstallations, Installation, User, type GitHubTokens } from "../types/types.js"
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
    const res = await fetch('https://api.github.com/user/installations', {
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

//TODO refresh token api endpoint

export { exchangeCode, getUser, getUserInstallations }