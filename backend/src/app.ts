import express from 'express'
import session from 'express-session'
import { SESSION_SECRET } from './utils/config.js'
import healthRouter from './controllers/health.js'
import { webhooksMiddleware } from './controllers/webhooks.js'
import authRouter from './controllers/auth.js'
import dashboardRouter from './controllers/dashboard.js'


const app = express()

app.use(webhooksMiddleware)

app.use(express.json())

app.use(session({
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax' },
  //TODO: add secure true and maxAge for prod
}))

app.use('/', dashboardRouter)
app.use('/health', healthRouter)
app.use('/auth', authRouter)

export default app