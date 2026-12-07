import 'express-session'
import type { User } from './types.ts'

declare module 'express-session' {
  interface SessionData {
    state?: string
    user?: User
    tokens?: {
      accessToken: string
      expiresAt: number
      refreshToken: string
    }
  }
}