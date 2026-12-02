import 'dotenv/config'

const narrowEnvType = (key: string ) => {
  const value = process.env[key]
  if (!value) throw new Error(`Missing environment variable: ${key}`)
  return value
}

const PORT = Number(narrowEnvType('PORT'))
if (Number.isNaN(PORT)) throw new Error(`Invalid PORT ${(narrowEnvType('PORT'))}`)

const SMEE_URL = narrowEnvType('SMEE_URL')
const WEBHOOK_SECRET = narrowEnvType('WEBHOOK_SECRET')

const DATABASE_URL = narrowEnvType('DATABASE_URL')

const GITHUB_CLIENT_ID = narrowEnvType('GITHUB_CLIENT_ID')
const GITHUB_CLIENT_SECRET = narrowEnvType('GITHUB_CLIENT_SECRET')
const GITHUB_CALLBACK_URL = narrowEnvType('GITHUB_CALLBACK_URL')
const SESSION_SECRET = narrowEnvType('SESSION_SECRET')


export { PORT, SMEE_URL, WEBHOOK_SECRET, DATABASE_URL, GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET, GITHUB_CALLBACK_URL, SESSION_SECRET }

