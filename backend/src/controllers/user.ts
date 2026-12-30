import { Router } from 'express'
import { getCurrentStates } from '../services/db/follows.js'

const userRouter = Router()

userRouter.get('/follows', async (req, res) => {
    const userId = req.session.user!.githubId // handled by requireUser

    const follows = await getCurrentStates(userId)

    return res.json(follows)
})

export default userRouter