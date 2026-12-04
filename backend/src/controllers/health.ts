import { Router } from 'express'

const healthRouter = Router()

healthRouter.get('/', (_req, res) => {
    res.json('ok')
})

export default healthRouter