import { type User } from "../types"
import LogoutButton from "../components/LogoutButton"

type DashboardProps = { user: User, onLogout: () => void, onError: (message: string) => void}

const Dashboard = ({ user, onLogout, onError }: DashboardProps) => {
    return(
        <>
            <div>Logged in as {user.login}</div>
            <div>
                <LogoutButton onLogout={onLogout} onError={onError} />
            </div>
        </> 
    )
}

export default Dashboard