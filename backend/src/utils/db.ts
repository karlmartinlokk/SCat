import pg from 'pg'
import { DATABASE_URL } from './config.js'

const pool = new pg.Pool({ 
    connectionString: DATABASE_URL,
    connectionTimeoutMillis: 3000
})

pool.on('error', (err) => {
    console.error('Postgres client error: ', err)
})

export { pool }