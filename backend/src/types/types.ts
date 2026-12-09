interface GitHubTokens {
    access_token: string,
    expires_in: number,
    refresh_token: string,
    error?: string,
    error_description?: string,
}

interface GitHubUser {
    login: string,
    id: number,
    avatar_url: string,
    html_url: string,
}

interface User {
    githubId: number
    login: string
    avatarUrl: string
    htmlUrl: string
}
export { GitHubTokens, GitHubUser, User }