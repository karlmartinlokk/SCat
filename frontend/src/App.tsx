import { useEffect, useState } from 'react'
import { type User } from './types'
import Dashboard from './pages/Dashboard'
import { getUser } from './services/auth'

const App = () => {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const wrapper = async () => setUser(await getUser())
    wrapper()
  }, [])

  return(
    <>
      { user
        ? <Dashboard user={user} onLogout={() => setUser(null)}/>
        : <a href="/auth/github">Login with GitHub</a>
      }
    </>
  )
}

export default App