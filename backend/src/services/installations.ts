import { Installation, Repo } from "../types/types.js"
import { pool } from "../utils/db.js"

const createInstallation = async (installation: Installation, repos: Repo[] | undefined) => {
    // TODO: pool.connect() → BEGIN → installation upsert → repo upserts → COMMIT, ROLLBACK on error, release() in finally
    await pool.query(
        ``
    )
}

const deleteInstallation = async (installationId: number) => {
    await pool.query(
        ``
    )
}

const addRepos = async (installationId: number, repos: Repo[]) => {
    await pool.query(
        ``
    )
}

const removeRepos = async (repoIds: number[]) => {
    await pool.query(
        ``
    )
}

export { createInstallation, deleteInstallation, addRepos, removeRepos }
