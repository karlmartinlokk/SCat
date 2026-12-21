import { GitHubEvent, Repo } from "../../types/types.js"
import { pool } from "../../utils/db.js"

const addEvent = async ({deliveryId, type, action, actorGithubId, actorUsername, payload}: GitHubEvent, repo: Repo, installationId: number) => {
    await pool.query(
        `INSERT INTO repos (github_id, full_name, installation_github_id)
        VALUES ($1, $2, $3)
        ON CONFLICT (github_id)
        DO UPDATE SET full_name = EXCLUDED.full_name, installation_github_id = EXCLUDED.installation_github_id;`,
        [repo.githubId, repo.fullName, installationId]
    )

    const res = await pool.query(
        `INSERT INTO events (delivery_id, repo_github_id, type, action, actor_github_id, actor_username, payload)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        ON CONFLICT (delivery_id) DO NOTHING;`,
        [deliveryId, repo.githubId, type, action, actorGithubId, actorUsername, payload]
    )
    return res.rowCount === 1 // false when the delivery was already stored
}

const isSick = async (viewerId: number, repoGithubId: number): Promise<boolean> => {
    const res = await pool.query<{ 'sick': boolean }>(
        `SELECT EXISTS (
            SELECT 1 FROM events
            WHERE payload->'workflow_run'->>'conclusion' = 'failure' AND (
                COALESCE(
                    (SELECT received_at FROM events
                    WHERE payload->'workflow_run'->>'conclusion' = 'success'
                    AND repo_github_id = $2
                    ORDER BY received_at DESC LIMIT 1),
                '-infinity')
            ) < received_at
            AND (payload->'workflow_run'->'actor'->>'id')::bigint = $1
            AND repo_github_id = $2
        ) AS sick;`,
        [viewerId, repoGithubId]
    )

    return res.rows[0].sick
}

const hasPendingReview = async (): Promise<boolean> => {
    await pool.query(
        ``
    )
    return false
}

export { addEvent, isSick, hasPendingReview }