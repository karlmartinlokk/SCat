import AttentionQueue from "../components/AttentionQueue"
import Footer from "../components/Footer"
import Header from "../components/Header"
import NeutralRepos from "../components/NeutralRepos"
import History from "../components/History"
import type { HeaderProps } from "../types"

const Dashboard = ({ onLogout, onError }: HeaderProps) => {
    return(
        <div className="flex min-h-svh flex-col">
            <Header onLogout={onLogout} onError={onError}/>
            <main className="flex-1">
                <h1 className="sr-only">2 repos need you</h1>
                <AttentionQueue/>
                <div className="wrap grid gap-10 pt-12 pb-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-11 md:pt-19 lg:gap-20">
                    <NeutralRepos/>
                    <History/>
                </div>
            </main>
            <Footer/>
        </div>
    )
}

export default Dashboard