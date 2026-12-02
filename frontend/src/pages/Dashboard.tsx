import { type User } from "../types"

type DashboardProps = { user: User }

const Dashboard = ({ user }: DashboardProps) => {
    return(
        <p>Logged in as {user.login}</p>
    )
}

export default Dashboard