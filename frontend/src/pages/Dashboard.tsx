import { type User } from "../types"
import LogoutButton from "../components/LogoutButton"

type DashboardProps = { user: User, onLogout: () => void }

const Dashboard = ({ user, onLogout }: DashboardProps) => {
    return(
        <>
            <div>Logged in as {user.login}</div>
            <div>
                <LogoutButton onLogout={onLogout} />
            </div>
        </> 
    )
}

export default Dashboard