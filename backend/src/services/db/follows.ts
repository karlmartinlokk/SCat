import { CatState } from "../../types/types.js"
import { pool } from "../../utils/db.js"

const getFollowers = async (repoGithubId: number): Promise<number[]> => {
    const res = await pool.query<{ user_github_id: string }>(
        `SELECT user_github_id FROM follows
        WHERE repo_github_id = $1;`,
        [repoGithubId]
    )
    const userIds = res.rows.map(row => Number(row.user_github_id))
    return userIds
}

const setState = async (mood: CatState, userGithubId: number, repoGithubId: number) => {
    const res = await pool.query(
        `UPDATE follows SET mood = $1
        WHERE user_github_id = $2
        AND repo_github_id = $3
        AND mood != $1;`,
        [mood, userGithubId, repoGithubId]
    )
    return res.rowCount === 1
}

export { getFollowers, setState }