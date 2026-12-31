import express from 'express'
import session from 'express-session'
import connectPgSimple from 'connect-pg-simple'
import { SESSION_SECRET } from './utils/config.js'
import healthRouter from './controllers/health.js'
import { webhooksMiddleware } from './controllers/webhooks.js'
import authRouter from './controllers/auth.js'
import { pool } from './utils/db.js'
import sseRouter from './controllers/sse.js'
import userRouter from './controllers/user.js'

import requireUser from './middleware/requireUser.js'


const app = express()
app.set('trust proxy', 1)

app.use(webhooksMiddleware)

app.use(express.json())

const PgStore = connectPgSimple(session)
app.use(session({
  store: new PgStore({
    pool: pool,
    tableName: 'sessions'
  }),

  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in ms
  },
}))

app.use('/health', healthRouter)
app.use('/auth', authRouter)
app.use('/user', requireUser, userRouter)
app.use('/stream', requireUser, sseRouter)

export default app