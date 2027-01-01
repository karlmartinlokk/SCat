interface User {
    githubId: number
    login: string
    avatarUrl: string
    htmlUrl: string
}

type HeaderProps = { onLogout: () => void, onError: (message: string) => void}

export { type User, type HeaderProps }