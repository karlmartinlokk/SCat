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

    if (userClients.size === 0) connectedUsers.delete(userId)
    userClients.delete(client)

    return userClients.size
}

const sendToUser = (_message: unknown) => {
    
}

export {connectClient, disconnectClient, sendToUser}