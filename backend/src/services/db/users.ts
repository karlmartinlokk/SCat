import { pool } from "../../utils/db.js"

const upsertUser = async (githubId: number, login: string, avatarUrl: string) => {
    await pool.query(
        `INSERT INTO users (github_id, username, avatar_url)
        VALUES ($1, $2, $3)
        ON CONFLICT (github_id)
        DO UPDATE SET username = EXCLUDED.username, avatar_url = EXCLUDED.avatar_url;`,
        [githubId, login, avatarUrl]
    )
}

export { upsertUser }