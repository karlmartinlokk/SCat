import { Router } from 'express'
import { getCurrentStates, unfollowRepo } from '../services/db/follows.js'
import { getUserRepos } from '../services/github.js'
import requireToken from '../middleware/requireToken.js'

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

userRouter.delete('/follows/:id', async (req, res) => {
    const userId = req.session.user!.githubId // handled by requireUser
    const repoId = Number(req.params.id)

    if (!Number.isSafeInteger(repoId)) return res.sendStatus(400)

    await unfollowRepo(userId, repoId)

    return res.sendStatus(204)
})

export default userRouter