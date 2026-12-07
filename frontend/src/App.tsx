import { useEffect, useState } from 'react'
import { type User } from './types'
import Dashboard from './pages/Dashboard'
import { getUser } from './services/auth'

const App = () => {
  const [user, setUser] = useState<User | null | undefined>(undefined)

  useEffect(() => {
    const wrapper = async () => setUser(await getUser())
    wrapper()
  }, [])

  return(
    <>
      { user === undefined && null } {/* TODO: add loading animation */}
      { user === null && <a href="/auth/github">Login with GitHub</a> }

      { user && <Dashboard user={user} onLogout={() => setUser(null)}/> }
    </>
  )
}

export default App