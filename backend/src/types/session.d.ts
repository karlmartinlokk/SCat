import 'express-session'

declare module 'express-session' {
  interface SessionData {
    state?: string
    user?: {
      githubId: number
      login: string
      avatarUrl: string
    }
  }
}