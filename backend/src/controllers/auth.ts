import { Router } from "express";
import crypto from 'node:crypto'
import { GITHUB_CALLBACK_URL, GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET } from "../utils/config.js";
import { exchangeCode, getUser } from "../services/github.js";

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

authRouter.get('/github/callback', async (request, response) => {
    const { code, state } = request.query

    if (!code || typeof code !== 'string' || !state || state !== request.session.state) return response.sendStatus(403)
    // TODO: redirect to login screen with error

    delete request.session.state //state is single-use
    const { access_token } = await exchangeCode(
        GITHUB_CLIENT_ID,
        GITHUB_CLIENT_SECRET,
        code,
    )
    const res = await getUser(access_token)
    console.log(res)
    response.redirect('http://localhost:5173/')
})

authRouter.post('/logout', (request, response) => {
    request.session.destroy(() => {
        response.clearCookie('connect.sid')
        return response.sendStatus(204)
    })
})

authRouter.get('/session', (request, response) => {
    return response.send('some token')
})


export default authRouter