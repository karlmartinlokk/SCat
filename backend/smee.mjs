import SmeeClient from "smee-client"
import { PORT } from './src/utils/config.ts'

const SMEE_URL = process.env.SMEE_URL
if (!SMEE_URL) throw new Error(`Missing SMEE_URL`)

const smee = new SmeeClient({
  source: SMEE_URL,
  target: `http://localhost:${PORT}/webhooks`,
  logger: console
});

await smee.start()