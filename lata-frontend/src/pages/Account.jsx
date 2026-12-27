import { useEffect, useState } from 'react'
import { userFetch } from '../api.js'
import { useAuth } from '../auth/useAuth.js'
import GoogleButton from '../components/GoogleButton.jsx'
import MyOrders from '../components/MyOrders.jsx'

function Account() {
  const { token, signIn, signOut } = useAuth()
  const [result, setResult] = useState(null)

  useEffect(() => {
    if (!token) return
    const controller = new AbortController()

    userFetch('/api/me', token, controller.signal)
      .then((profile) => setResult({ token, profile }))
      .catch((err) => {
        if (err.name === 'AbortError') return
        // 401 means the sign-in has expired (it lasts about an hour)
        if (err.status === 401) signOut()
        else setResult({ token, error: true })
      })

    return () => controller.abort()
  }, [token, signOut])

  if (!token) {
    return (
      <section className="hero">
        <h1>Your account</h1>
        <p>Sign in to see your details. You can still order without signing in.</p>
        <GoogleButton onToken={signIn} />
      </section>
    )
  }

  const current = result?.token === token ? result : null

  return (
    <>
      <section className="hero">
        {!current && <p>Loading...</p>}
        {current?.error && <p>We couldn't load your account. Please try again.</p>}
        {current?.profile && (
          <>
            <h1>Welcome, {current.profile.name}</h1>
            <p>{current.profile.email}</p>
          </>
        )}
        <button className="button outline" onClick={signOut}>Sign out</button>
      </section>

      {current?.profile && <MyOrders key={token} token={token} />}
    </>
  )
}

export default Account
