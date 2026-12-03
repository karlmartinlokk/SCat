import { GitHubUser, type GitHubTokens } from "../types/types.js"

const exchangeCode = async (client_id: string, client_secret: string, code: string ) => {
    const response = await fetch('https://github.com/login/oauth/access_token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ client_id, client_secret, code })
    })
    // if error in response.json()
    const data = (await response.json()) as GitHubTokens
    const { access_token, expires_in, refresh_token } = data
    return { access_token, expires_in, refresh_token }
}

const getUser = async (access_token: string) => {
    const response = await fetch('https://api.github.com/user', {
        method: 'GET',
        headers: { 'Authorization': `Bearer ${access_token}`, 'Content-Type': 'application/json', Accept: 'application/json' },
    })
    const data = (await response.json()) as GitHubUser
    const { login, id, avatar_url, html_url } = data
    return { login, id, avatar_url, html_url }
}

export { exchangeCode, getUser }