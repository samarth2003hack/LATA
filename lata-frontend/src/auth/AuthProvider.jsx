import { useCallback, useState } from 'react'
import { AuthContext } from './useAuth.js'

// sessionStorage is cleared when the tab is closed
const STORAGE_KEY = 'lata-id-token'

function AuthProvider({ children }) {
  const [token, setToken] = useState(() => sessionStorage.getItem(STORAGE_KEY) ?? '')

  const signIn = useCallback((nextToken) => {
    sessionStorage.setItem(STORAGE_KEY, nextToken)
    setToken(nextToken)
  }, [])

  const signOut = useCallback(() => {
    sessionStorage.removeItem(STORAGE_KEY)
    window.google?.accounts.id.disableAutoSelect()
    setToken('')
  }, [])

  return <AuthContext value={{ token, signIn, signOut }}>{children}</AuthContext>
}

export default AuthProvider
