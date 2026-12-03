interface GitHubTokens {
    access_token: string,
    expires_in: number,
    refresh_token: string,
}

interface GitHubUser {
    login: string,
    id: number,
    avatar_url: string,
    html_url: string,
}

export { GitHubTokens, GitHubUser }