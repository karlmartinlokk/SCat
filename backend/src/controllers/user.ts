import { Router } from 'express'
import { followRepo, getCurrentStates, unfollowRepo } from '../services/db/follows.js'
import { getUserRepos } from '../services/github.js'
import requireToken from '../middleware/requireToken.js'
import { createInstallation } from '../services/db/installations.js'
import { recomputeState } from '../services/catState.js'

const userRouter = Router()

userRouter.get('/repos', requireToken, async (req, res) => {
    const accessToken = req.session.tokens!.accessToken

    const repos = await getUserRepos(accessToken)

    return res.json(repos)
})

userRouter.get('/follows', async (req, res) => {
    const userId = req.session.user!.githubId // handled by requireUser

    const follows = await getCurrentStates(userId)

    return res.json(follows)
})

userRouter.put('/follows/:id', requireToken, async (req, res) => {
    const userId = req.session.user!.githubId // handled by requireUser
    const accessToken = req.session.tokens!.accessToken

    const repoId = Number(req.params.id)
    if (!Number.isSafeInteger(repoId)) return res.sendStatus(400)

    const installationRepos = await getUserRepos(accessToken)
    const installationWithRepo = installationRepos.find(install => install.repos.some((repo) => repo.githubId === repoId))
    if (!installationWithRepo) return res.sendStatus(403)

    const repo = installationWithRepo.repos.find(repo => repo.githubId === repoId)
    await createInstallation(installationWithRepo.installation, [repo!])

    await followRepo(userId, repoId)

    await recomputeState(userId, repoId, null, null)
    const currentState = (await getCurrentStates(userId)).find(state => state.repoGithubId === repoId)

    return res.json(currentState)
})

userRouter.delete('/follows/:id', async (req, res) => {
    const userId = req.session.user!.githubId // handled by requireUser

    const repoId = Number(req.params.id)
    if (!Number.isSafeInteger(repoId)) return res.sendStatus(400)

    await unfollowRepo(userId, repoId)

    return res.sendStatus(204)
})

export default userRouter