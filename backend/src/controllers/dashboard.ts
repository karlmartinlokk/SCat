import { Router } from 'express'

const dashboardRouter = Router()

dashboardRouter.get('/', (_request, response) => {
    return response.json()
})

export default dashboardRouter