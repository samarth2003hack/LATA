import { useEffect, useState } from 'react'
import { adminFetch, rupees } from '../api.js'

function OrderDetails({ id, auth }) {
  const [order, setOrder] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    adminFetch(`/api/admin/orders/${id}`, auth)
      .then(setOrder)
      .catch((err) => setError(err.message))
  }, [id, auth])

  if (error) return <p className="mt-3 text-berry-dark">{error}</p>
  if (!order) return <p className="mt-3 muted">Loading...</p>

  const address = [order.address, order.city, order.pincode].filter(Boolean).join(', ')

  return (
    <div className="mt-3 space-y-3 border-t border-blush pt-3 text-sm">
      <p className="capitalize">{order.deliveryMethod.replace('_', ' ')}</p>
      {address && <p>{address}</p>}
      {order.notes && <p>Order note: {order.notes}</p>}

      {order.items.map((item, index) => (
        <div key={index}>
          <p className="font-medium">
            {item.quantity} × {item.title} ({rupees(item.unitPriceInr)} each)
          </p>
          {item.detail && <p className="muted">{item.detail}</p>}
          {item.notes && <p>Note: {item.notes}</p>}

          {item.measurementsFor && (
            <div className="mt-1 rounded-lg bg-canvas p-3">
              <p className="font-medium">Measurements (inches): {item.measurementsFor}</p>
              <dl className="mt-1 grid grid-cols-2 gap-x-4">
                {Object.entries(item.measurements).map(([label, value]) => (
                  <div className="flex justify-between" key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default OrderDetails