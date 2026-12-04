import { logout } from "../services/auth"

type LogoutButtonProps = { onLogout: () => void }

const LogoutButton = ({ onLogout }: LogoutButtonProps) => {
    const handleLogout = async () => {
        await logout()
        onLogout()
    }

    return <button onClick={handleLogout}>logout</button>
}

export default LogoutButton
