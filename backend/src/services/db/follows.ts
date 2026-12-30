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

const setState = async (mood: CatState, moodLabel: string | null, moodReceivedAt: Date | null, userGithubId: number, repoGithubId: number) => {
    const res = await pool.query(
        `UPDATE follows SET mood = $1, mood_label = $2, mood_received_at = $3
        WHERE user_github_id = $4
        AND repo_github_id = $5
        AND mood != $1;`,
        [mood, moodLabel, moodReceivedAt, userGithubId, repoGithubId]
    )
    return res.rowCount === 1
}

const getCurrentStates = async (userGithubId: number) => {
    const res = await pool.query<{ repo_github_id: string, full_name: string, mood: CatState, mood_label: string | null, mood_received_at: Date | null }>(
        `SELECT repo_github_id, full_name, mood, mood_label, mood_received_at FROM follows
        JOIN repos ON repo_github_id = github_id
        WHERE user_github_id = $1;`,
        [userGithubId]
    )
    const currentStates = res.rows.map(row => ({
        repoGithubId: Number(row.repo_github_id),
        fullName: row.full_name,
        mood: row.mood,
        moodLabel: row.mood_label,
        moodReceivedAt: row.mood_received_at
    }))
    return currentStates
}

const followRepo = async (userGithubId: number, repoGithubId: number) => {
    await pool.query(
        `INSERT INTO follows (user_github_id, repo_github_id)
        VALUES ($1, $2)
        ON CONFLICT (user_github_id, repo_github_id)
        DO NOTHING;`,
        [userGithubId, repoGithubId]
    )
}

const unfollowRepo = async (userGithubId: number, repoGithubId: number) => {
    await pool.query(
        `DELETE FROM follows
        WHERE user_github_id = $1
        AND repo_github_id = $2`,
        [userGithubId, repoGithubId]
    )
}

export { getFollowers, setState, getCurrentStates, followRepo, unfollowRepo }