import { Router } from "express";

const sseRouter = Router()

const clients = new Set()
sseRouter.get('/', (req, res) => {
    res.writeHead(200, {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
    })
    res.write(':connected\n\n');
    const interval = setInterval(() => {
        res.write(`data: ${new Date().toISOString()}\n\n`)
        console.log('data written')
    }, 1000)

    clients.add(res)
    console.log(`Client connected. Total clients: ${clients.size}`)

    req.on('close', () => {
        clearInterval(interval)
        clients.delete(res);
        console.log(`Client disconnected. Total clients: ${clients.size}`);
    })
})

export default sseRouter