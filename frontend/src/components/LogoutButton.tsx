import { logout } from "../services/auth"

type LogoutButtonProps = { onLogout: () => void, onError: (message: string) => void }

const LogoutButton = ({ onLogout, onError }: LogoutButtonProps) => {
    const handleLogout = async () => {
        try {
            await logout()
            onLogout()            
        } catch (err) {
            console.error(err)
            onError('Logout failed, please try again.')
        }
    }

    return <button type="button" className="text-btn max-md:ml-auto" onClick={handleLogout}>logout</button>
    
}

export default LogoutButton
