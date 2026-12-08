import { useEffect, useState } from 'react'
import { type User } from './types'
import Dashboard from './pages/Dashboard'
import { getUser } from './services/auth'

const App = () => {
  const [user, setUser] = useState<User | null | undefined>(undefined)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    history.replaceState(null, "", window.location.pathname)

    const urlError = params.get('error')
    const wrapper = async () => {
      if (urlError === 'access_denied') setError('GitHub authorization failed, please try again.')
      if (urlError === 'missing_code') setError('Error getting code from GitHub, please try again.')
      if (urlError === 'state_mismatch') setError('Error getting or cross-validating state, please try again.')
      if (urlError === 'login_failed') setError('Something went wrong, please try again later.')

      try {
        setUser(await getUser())
      } catch {
        setError('Error fetching user.')
        setUser(null)
      }
    }
    wrapper()
  }, [])

  return(
    <>
      { error && <p>{error}</p>}
      { user === undefined && null } {/* TODO: add loading animation */}
      { user === null && <a href="/auth/github">Login with GitHub</a> }

      { user && <Dashboard user={user} onLogout={() => {setUser(null); setError(null)}} onError={(message) => setError(message)}/> }
    </>
  )
}

export default App