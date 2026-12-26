import { Router } from "express";
import { connectClient, disconnectClient, heartbeat, sendToClient } from "../services/sse.js";
import { getCurrentStates } from "../services/db/follows.js";

const sseRouter = Router()

sseRouter.get('/', async (req, res) => {
    const userId = req.session.user?.githubId
    if (!userId) return res.status(401).send('No user ID found')

    const currentStates = await getCurrentStates(userId)

    res.writeHead(200, {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
    })
    res.flushHeaders()

    currentStates.forEach(state => {
        const payload = {
            repoGithubId: state.repoGithubId,
            state: state.mood,
            label: state.moodLabel,
            receivedAt: state.moodReceivedAt
        }
        sendToClient(res, 'state', payload)
    })

    let count = connectClient(userId, res)
    const heartbeatId = heartbeat(res, 25000)
    console.log(`Client connected. Total clients ${count} for user ${userId}`)

    req.on('close', () => {
        count = disconnectClient(userId, res)
        clearInterval(heartbeatId)
        console.log(`Client disconnected. Total clients ${count} for user ${userId}`);
    })
})

export default sseRouter