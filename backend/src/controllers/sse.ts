import { Router } from "express";
import { connectClient, disconnectClient, heartbeat } from "../services/sse.js";

const sseRouter = Router()

sseRouter.get('/', (req, res) => {
    const userId = req.session.user?.githubId
    if (!userId) return res.status(401).send('No user ID found')

    res.writeHead(200, {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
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