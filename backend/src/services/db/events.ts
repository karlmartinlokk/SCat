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

    const res = await pool.query<{ received_at: Date }>(
        `INSERT INTO events (delivery_id, repo_github_id, type, action, actor_github_id, actor_username, payload)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        ON CONFLICT (delivery_id) DO NOTHING
        RETURNING received_at;`,
        [deliveryId, repo.githubId, type, action, actorGithubId, actorUsername, payload]
    )

    if (res.rowCount === 1) return res.rows[0].received_at // rowCount is 0 for redeliveries
    return null
}

const isSick = async (viewerId: number, repoGithubId: number): Promise<boolean> => {
    const res = await pool.query<{ 'sick': boolean }>(
        `SELECT EXISTS (
            SELECT 1 FROM events f
            WHERE f.payload->'workflow_run'->>'conclusion' = 'failure' AND (
                COALESCE(
                    (SELECT s.received_at FROM events s
                    WHERE s.payload->'workflow_run'->>'conclusion' = 'success'
                    AND s.repo_github_id = $2
                    AND s.payload->'workflow_run'->>'head_branch' = f.payload->'workflow_run'->>'head_branch'
                    AND s.payload->'workflow_run'->>'workflow_id' = f.payload->'workflow_run'->>'workflow_id'
                    ORDER BY s.received_at DESC LIMIT 1),
                '-infinity')
            ) < f.received_at
            AND (f.payload->'workflow_run'->'actor'->>'id')::bigint = $1
            AND f.repo_github_id = $2
        ) AS sick;`,
        [viewerId, repoGithubId]
    )

    return res.rows[0].sick
}

const hasPendingReview = async (viewerId: number, repoGithubId: number): Promise<boolean> => {
    const res = await pool.query<{ 'pending': boolean }>(
        `SELECT EXISTS (
        SELECT 1 FROM events requested
        WHERE requested.type = 'pull_request' AND requested.action = 'review_requested' AND (
            COALESCE((
                SELECT resolved.received_at FROM events resolved
                WHERE (
                    (resolved.type = 'pull_request_review' AND resolved.action = 'submitted' AND (resolved.payload->'review'->'user'->>'id')::bigint = $1)
                    OR
                    (resolved.type = 'pull_request' AND resolved.action = 'review_request_removed' AND (resolved.payload->'requested_reviewer'->>'id')::bigint = $1)
                    ) AND 
                    resolved.payload->'pull_request'->>'number' = requested.payload->'pull_request'->>'number'
                    AND
                    resolved.repo_github_id = $2
                ORDER BY resolved.received_at DESC LIMIT 1),
            '-infinity')
        ) < requested.received_at
        AND (requested.payload->'requested_reviewer'->>'id')::bigint = $1
        AND requested.repo_github_id = $2
        AND COALESCE ((
            SELECT status.action FROM events status
            WHERE status.type = 'pull_request' AND status.action IN ('closed', 'reopened')
            AND status.repo_github_id = requested.repo_github_id
            AND status.payload->'pull_request'->>'number'= requested.payload->'pull_request'->>'number'
            ORDER BY status.received_at DESC LIMIT 1
        ), 'reopened') != 'closed'
        ) AS pending`,
        [viewerId, repoGithubId]
    )
    return res.rows[0].pending
}

export { addEvent, isSick, hasPendingReview }