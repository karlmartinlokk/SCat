type GitEventName = 'push' | 'pull_request.opened' | 'pull_request.reopened' | 'pull_request.review_requested' | 'pull_request.review_request_removed' | 'pull_request_review.submitted' | 'pull_request.closed' | 'workflow_run.completed'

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

interface GitHubUserInstallations {
    installations: {
        id: number,
        account: {
            login: string,
            type: AccountType
        }
    }[]
}

interface GitHubInstallationRepos {
    repositories: {
        id: number
        full_name: string
    }[]
}

interface GitHubEvent {
    deliveryId: string
    type: string
    action: string | null
    actorGithubId: number
    actorUsername: string
    payload: object
}

interface User {
    githubId: number
    login: string
    avatarUrl: string
    htmlUrl: string
}

type AccountType = 'User' | 'Organization'

interface Installation {
    githubId: number
    accountName: string
    accountType: AccountType
}

interface Repo {
    githubId: number
    fullName: string
}

interface InstallationRepos {
    installation: Installation
    repos: Repo[]
}

type CatState = 'neutral' | 'curious_request' | 'sick'
type CatReaction = 'watch' | 'curious_generic' | 'celebrate'

export { 
        GitEventName, GitHubTokens, GitHubUser, GitHubUserInstallations, GitHubInstallationRepos, GitHubEvent, User, AccountType, 
        Installation, Repo, InstallationRepos, CatState, CatReaction
    }