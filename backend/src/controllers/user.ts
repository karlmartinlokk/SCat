import { Router } from 'express'
import { getCurrentStates, unfollowRepo } from '../services/db/follows.js'

const userRouter = Router()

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