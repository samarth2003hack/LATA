import { useCallback, useEffect, useState } from 'react'
import { adminFetch } from '../api.js'

function StockManager({ auth }) {
  const [rows, setRows] = useState([])
  const [message, setMessage] = useState('')

  const load = useCallback(
    () =>
      adminFetch('/api/admin/variants', auth)
        .then(setRows)
        .catch((err) => setMessage(err.message)),
    [auth],
  )

  useEffect(() => {
    load()
  }, [load])

  async function restock(event, sku) {
    event.preventDefault()
    const form = event.currentTarget
    const quantity = Number(new FormData(form).get('quantity'))

    try {
      await adminFetch(`/api/admin/variants/${encodeURIComponent(sku)}/restock`, auth, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity }),
      })
      form.reset()
      setMessage(`Added ${quantity} to ${sku}.`)
      await load()
    } catch (err) {
      setMessage(err.message)
    }
  }

  return (
    <details className="mb-4 rounded-2xl border border-blush bg-white p-4">
      <summary className="cursor-pointer font-medium">Stock</summary>

      {message && <p className="mt-2 text-sm text-berry-dark" role="status">{message}</p>}

      <ul className="mt-3 space-y-3">
        {rows.map((row) => (
          <li className="flex items-center justify-between gap-3 text-sm" key={row.sku}>
            <div>
              <p className="font-medium">{row.productName}</p>
              <p className="muted">{row.color} · {row.size} · {row.sku}</p>
              <p>
                In stock: {row.stockQty}
                {row.stockQty <= row.reorderLevel && (
                  <span className="ml-2 rounded-full bg-blush px-2 text-berry-dark">Low</span>
                )}
              </p>
            </div>

            <form className="flex shrink-0 gap-2" onSubmit={(event) => restock(event, row.sku)}>
              <input
                className="w-16 rounded-lg border border-blush px-2"
                name="quantity"
                type="number"
                min="1"
                max="1000"
                aria-label={`Pieces to add to ${row.sku}`}
                required
              />
              <button className="chip" type="submit">Add</button>
            </form>
          </li>
        ))}
      </ul>
    </details>
  )
}

export default StockManager