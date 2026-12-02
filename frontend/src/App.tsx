import { useEffect, useState } from 'react'
import { type User } from './types'
import Dashboard from './pages/Dashboard'

const App = () => {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    fetch('/auth/session')
      .then(res => (res.ok ? res.json() : null))
      .then(setUser)
  }, [])

  return(
    <>
      { user
        ? <Dashboard user={user}/>
        : <a href="/auth/github">Login with GitHub</a>
      }
    </>
  )
}

export default App