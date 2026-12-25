import type { Response } from 'express'

const connectedUsers = new Map<number, Set<Response>>()

const connectClient = (userId: number, client: Response) => {
    let userClients = connectedUsers.get(userId)

    if (!userClients) {
        userClients = new Set<Response>()
        connectedUsers.set(userId, userClients)
    }

    userClients.add(client)

    return userClients.size
}

const disconnectClient = (userId: number, client: Response) => {
    const userClients = connectedUsers.get(userId)

    if (!userClients) return 0

    userClients.delete(client)
    if (userClients.size === 0) connectedUsers.delete(userId)

    return userClients.size
}

const sendToUser = (userId: number, event: string, payload: unknown) => {
    const userClients = connectedUsers.get(userId)

    if (!userClients) return

    const message = `event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`

    for (const client of userClients) {
        client.write(message)
    }
}

export {connectClient, disconnectClient, sendToUser}