import { useEffect, useState } from 'react'
import { rupees, userFetch } from '../api.js'

const STEPS = [
  { status: 'pending', label: 'Placed' },
  { status: 'confirmed', label: 'Confirmed' },
  { status: 'in_progress', label: 'In progress' },
  { status: 'ready', label: 'Ready' },
  { status: 'delivered', label: 'Delivered' },
]

function Progress({ status }) {
  if (status === 'cancelled') {
    return <p className="mt-3 font-medium text-berry-dark">Cancelled</p>
  }
  const reached = STEPS.findIndex((step) => step.status === status)

  return (
    <ol className="mt-3 grid grid-cols-5 gap-1 text-center text-xs">
      {STEPS.map((step, index) => (
        <li key={step.status} aria-current={index === reached ? 'step' : undefined}>
          <div className={`mb-1 h-2 rounded-full ${index <= reached ? 'bg-berry' : 'bg-blush'}`} />
          <span className={index === reached ? 'font-semibold' : 'text-muted'}>{step.label}</span>
        </li>
      ))}
    </ol>
  )
}

function MyOrders({ token }) {
  const [orders, setOrders] = useState(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    userFetch('/api/me/orders', token, controller.signal)
      .then(setOrders)
      .catch((err) => {
        if (err.name !== 'AbortError') setError(true)
      })

    return () => controller.abort()
  }, [token])

  return (
    <section className="mt-6">
      <h2 className="mb-3 text-2xl font-bold">My Orders</h2>

      {error && <p>We couldn't load your orders. Please try again.</p>}
      {!error && !orders && <p>Loading orders...</p>}
      {orders?.length === 0 && <p>Orders you place while signed in will appear here.</p>}

      <ul className="space-y-3">
        {orders?.map((order) => (
          <li className="rounded-2xl border border-blush bg-white p-4" key={order.orderId}>
            <div className="flex justify-between gap-3">
              <h3>Order #{order.orderId}</h3>
              <p className="price">{rupees(order.totalInr)}</p>
            </div>
            <p className="muted">{new Date(order.createdAt).toLocaleDateString('en-IN')}</p>

            {order.items.map((item, index) => (
              <p className="mt-1 text-sm" key={index}>
                {item.quantity} × {item.title}
                {item.detail && <span className="muted"> ({item.detail})</span>}
              </p>
            ))}

            <Progress status={order.status} />
          </li>
        ))}
      </ul>
    </section>
  )
}

export default MyOrders
