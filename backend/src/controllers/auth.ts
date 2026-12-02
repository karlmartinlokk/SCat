import { Router } from "express";
import crypto from 'node:crypto'
import { GITHUB_CALLBACK_URL, GITHUB_CLIENT_ID } from "../utils/config.js";

const authRouter = Router()

//TODO: auth endpoint for install

authRouter.get('/github', (request, response) => {
    const state = crypto.randomBytes(32).toString('hex')
    request.session.state = state

    const params = new URLSearchParams({
        client_id: GITHUB_CLIENT_ID,
        redirect_uri: GITHUB_CALLBACK_URL,
        state,
    })

    response.redirect(`https://github.com/login/oauth/authorize?${params}`)
})

authRouter.get('/github/callback', (_request, response) => {
    response.redirect('/auth/session')
})

authRouter.post('/logout', (request, response) => {
    request.session.destroy(() => {
        response.clearCookie('connect.sid')
        return response.sendStatus(200)
    })
})

authRouter.get('/session', (request, response) => {
    return response.send('ok')
})


export default authRouter