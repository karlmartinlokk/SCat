import type { User } from "../types"

const getUser = async (): Promise<User | null> => {
    const res = await fetch('/auth/user')

    if (!res.ok) {
        if (res.status === 401) { return null } else { throw new Error('Server error') } 
    }

    return await res.json()
}

const logout = async (): Promise<void> => {
    const res = await fetch('/auth/logout', { method: 'POST' })

    if (!res.ok) throw new Error('Logout failed')
}

export { getUser, logout }