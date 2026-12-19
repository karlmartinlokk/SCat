import { Router } from "express";
import crypto from 'node:crypto'
import { GITHUB_CALLBACK_URL, GITHUB_CLIENT_ID } from "../utils/config.js";
import { exchangeCode, getUser } from "../services/github.js";
import { upsertUser } from "../services/db/users.js";

const authRouter = Router()

//TODO: auth endpoint for install

authRouter.get('/github', (req, res) => {
    const state = crypto.randomBytes(32).toString('hex')
    req.session.state = state

    const params = new URLSearchParams({
        client_id: GITHUB_CLIENT_ID,
        redirect_uri: GITHUB_CALLBACK_URL,
        state,
    })

    res.redirect(`https://github.com/login/oauth/authorize?${params}`)
})

authRouter.get('/github/callback', async (req, res, next) => {
    const { code, state, error } = req.query

    if (error) return res.redirect('/?error=access_denied')
    if (!code || typeof code !== 'string') return res.redirect('/?error=missing_code')
    if (!state || state !== req.session.state) return res.redirect('/?error=state_mismatch')
    
    delete req.session.state //state is single-use

    try {
        const { accessToken, expiresIn, refreshToken } = await exchangeCode(code)
        const { githubId, login, avatarUrl, htmlUrl } = await getUser(accessToken)

        await upsertUser(githubId, login, avatarUrl)

        req.session.regenerate((err) => {
            if (err) return next(err)

            req.session.tokens = {
                accessToken,
                expiresAt: Date.now() + expiresIn*1000, //absolute timestamp (ms), expiresIn is just a time period (s)
                refreshToken
            }
            req.session.user = {
                githubId,
                login,
                avatarUrl,
                htmlUrl
            }
            
            //regenerate is async so we wait for completion before redirecting, hence why its inside the callback
            res.redirect('/')
        })
    } catch (err) {
        console.error(err)
        res.redirect('/?error=login_failed')
    }

})

authRouter.post('/logout', (req, res, next) => {
    req.session.destroy((err) => {
        if (err) return next(err)

        res.clearCookie('connect.sid')

        return res.sendStatus(204)
    })
})

authRouter.get('/user', (req, res) => {
    if (!req.session.user) return res.sendStatus(401)
        
    return res.json(req.session.user)
})


export default authRouter