import { useState } from 'react'
import { adminFetch, basicAuth, rupees } from '../api.js'

const INPUT = 'mt-1 w-full rounded-lg border border-blush bg-white px-3 py-2'

function Admin() {
  const [auth, setAuth] = useState('')
  const [orders, setOrders] = useState([])
  const [error, setError] = useState('')

  async function load(nextAuth) {
    setError('')
    try {
      setOrders(await adminFetch('/api/admin/orders', nextAuth))
      setAuth(nextAuth)
    } catch (err) {
      setError(err.message)
    }
  }

  function handleLogin(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    load(basicAuth(form.get('email'), form.get('password')))
  }

  if (!auth) {
    return (
      <form className="mx-auto max-w-sm space-y-3" onSubmit={handleLogin}>
        <h1 className="page-title">Admin sign in</h1>
        <label className="block text-sm">
          Email
          <input className={INPUT} name="email" type="email" autoComplete="username" required />
        </label>
        <label className="block text-sm">
          Password
          <input className={INPUT} name="password" type="password" autoComplete="current-password" required />
        </label>
        {error && <p className="text-berry-dark" role="alert">{error}</p>}
        <button className="button w-full" type="submit">Sign in</button>
      </form>
    )
  }

  return (
    <>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h1>Orders</h1>
        <div className="flex gap-2">
          <button className="chip" onClick={() => load(auth)}>Refresh</button>
          <button className="chip" onClick={() => { setAuth(''); setOrders([]) }}>Sign out</button>
        </div>
      </div>

      {error && <p className="mb-3 text-berry-dark" role="alert">{error}</p>}
      {orders.length === 0 && <p>No orders yet.</p>}

      <ul className="space-y-3">
        {orders.map((order) => (
          <li className="rounded-2xl border border-blush bg-white p-4" key={order.orderId}>
            <div className="flex justify-between gap-3">
              <h3>#{order.orderId} · {order.customerName}</h3>
              <p className="price">{rupees(order.totalInr)}</p>
            </div>
            <p className="muted">
              {order.customerPhone} · {new Date(order.createdAt).toLocaleString('en-IN')}
            </p>
            <p className="mt-2 text-sm font-medium capitalize">
              {order.status.replace('_', ' ')} · payment {order.paymentStatus}
            </p>
          </li>
        ))}
      </ul>
    </>
  )
}

export default Admin