import { Installation, Repo } from "../../types/types.js"
import { pool } from "../../utils/db.js"

const createInstallation = async (installation: Installation, repos: Repo[] | undefined) => {
    const client = await pool.connect()

    try {
        await client.query('BEGIN')

        await client.query(
            `INSERT INTO installations (github_id, account_name, account_type)
            VALUES ($1, $2, $3)
            ON CONFLICT (github_id)
            DO UPDATE SET account_name = EXCLUDED.account_name;`,
            [installation.githubId, installation.accountName, installation.accountType]
        )

        for (const repo of repos ?? []) {
            await client.query(
                `INSERT INTO repos (github_id, full_name, installation_github_id)
                VALUES ($1, $2, $3)
                ON CONFLICT (github_id)
                DO UPDATE SET full_name = EXCLUDED.full_name, installation_github_id = EXCLUDED.installation_github_id;`,
                [repo.githubId, repo.fullName, installation.githubId]
            )
        }

        await client.query('COMMIT')
    } catch (err) {
        await client.query('ROLLBACK')
        throw err // re-throw so octokit answers 500 and github marks delivery as failed
    } finally {
        client.release()
    }
}

const deleteInstallation = async (installationId: number) => {
    await pool.query(
        `DELETE FROM installations
        WHERE github_id = $1;`,
        [installationId]
    )
}

const addRepos = async (repos: Repo[], installationId: number) => {
    for (const repo of repos) {
        await pool.query(
            `INSERT INTO repos (github_id, full_name, installation_github_id)
            VALUES ($1, $2, $3)
            ON CONFLICT (github_id)
            DO UPDATE SET full_name = EXCLUDED.full_name, installation_github_id = EXCLUDED.installation_github_id;`,
            [repo.githubId, repo.fullName, installationId]
        )
    } 
}

const removeRepos = async (repoIds: number[]) => {
    await pool.query(
        `DELETE FROM repos
        WHERE github_id = ANY($1);`,
        [repoIds]
    )
}

export { createInstallation, deleteInstallation, addRepos, removeRepos }
