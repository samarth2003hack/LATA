import { useEffect, useState } from 'react'
import { adminFetch, rupees } from '../api.js'

function PriceForm({ price, onSave }) {
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    const value = Number(new FormData(event.currentTarget).get('price'))
    setSaving(true)
    setMessage('')
    try {
      await onSave(value)
      setMessage('Price saved.')
    } catch (err) {
      setMessage(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="mt-1 flex flex-wrap items-center gap-2" onSubmit={handleSubmit}>
      <label>
        Final price each (₹)
        <input
          className="ml-2 w-28 rounded-lg border border-blush bg-white px-2 py-1"
          name="price"
          type="number"
          min="1"
          step="0.01"
          defaultValue={price}
          required
        />
      </label>
      <button className="chip" type="submit" disabled={saving}>
        {saving ? 'Saving...' : 'Save price'}
      </button>
      {message && <span className="text-berry-dark" role="status">{message}</span>}
    </form>
  )
}

function OrderDetails({ id, auth, status, onPriceChanged }) {
  const [order, setOrder] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    adminFetch(`/api/admin/orders/${id}`, auth)
      .then(setOrder)
      .catch((err) => setError(err.message))
  }, [id, auth])

  const closed = status === 'delivered' || status === 'cancelled'

  async function savePrice(itemId, unitPriceInr) {
    await adminFetch(`/api/admin/orders/${id}/items/${itemId}/price`, auth, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ unitPriceInr }),
    })
    setOrder(await adminFetch(`/api/admin/orders/${id}`, auth))
    onPriceChanged() // the order total in the list changes too
  }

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
          {item.custom && !closed && (
            <PriceForm
              price={item.unitPriceInr}
              onSave={(value) => savePrice(item.itemId, value)}
            />
          )}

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