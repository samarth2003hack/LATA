import { useCallback, useEffect, useState } from 'react'
import { adminFetch } from '../api.js'

const INPUT = 'mt-1 w-full rounded-lg border border-blush bg-white px-3 py-2'
const CATEGORIES = ['kurti', 'saree', 'blouse', 'lehenga', 'dress', 'other']
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL', 'FREE']

function AddProduct({ auth, onStockChanged }) {
  const [products, setProducts] = useState([])
  const [message, setMessage] = useState('')

  const load = useCallback(
    () =>
      adminFetch('/api/admin/products', auth)
        .then(setProducts)
        .catch((err) => setMessage(err.message)),
    [auth],
  )

  useEffect(() => {
    load()
  }, [load])

  function post(path, body) {
    return adminFetch(path, auth, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
  }

  async function addProduct(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))

    try {
      await post('/api/admin/products', data)
      form.reset()
      setMessage(`${data.name} added. Now add its sizes below.`)
      await load()
    } catch (err) {
      setMessage(err.message)
    }
  }

  async function addVariant(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))
    const sku = data.sku.trim().toUpperCase()

    try {
      await post(`/api/admin/products/${data.productId}/variants`, {
        sku,
        size: data.size,
        color: data.color,
        priceInr: Number(data.priceInr),
        stockQty: Number(data.stockQty),
      })
      // Keep the product, colour and price so the next size is quick to enter
      form.elements.sku.value = ''
      setMessage(`${sku} added.`)
      onStockChanged()
    } catch (err) {
      setMessage(err.message)
    }
  }

  return (
    <details className="mb-4 rounded-2xl border border-blush bg-white p-4 text-sm">
      <summary className="cursor-pointer text-base font-medium">Add a product</summary>

      {message && <p className="mt-2 text-berry-dark" role="status">{message}</p>}

      <form className="mt-3 space-y-3" onSubmit={addProduct}>
        <h3>1. New product</h3>
        <label className="block">
          Name
          <input className={INPUT} name="name" maxLength={100} required />
        </label>
        <label className="block">
          Category
          <select className={`${INPUT} capitalize`} name="category">
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label className="block">
          Description (optional)
          <textarea className={INPUT} name="description" maxLength={500} rows={2} />
        </label>
        <button className="button" type="submit">Add product</button>
      </form>

      <form className="mt-6 space-y-3 border-t border-blush pt-4" onSubmit={addVariant}>
        <h3>2. Add a colour and size</h3>
        <label className="block">
          Product
          <select className={INPUT} name="productId" required>
            {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </label>
        <label className="block">
          SKU (for example KUR-ANK-RED-XXL)
          <input className={INPUT} name="sku" pattern="[A-Za-z0-9\-]{4,40}" required />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            Colour
            <input className={INPUT} name="color" maxLength={30} required />
          </label>
          <label className="block">
            Size
            <select className={INPUT} name="size">
              {SIZES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label className="block">
            Price in ₹
            <input className={INPUT} name="priceInr" type="number" min="1" step="0.01" required />
          </label>
          <label className="block">
            Pieces in stock
            <input className={INPUT} name="stockQty" type="number" min="0" max="1000" required />
          </label>
        </div>
        <button className="button" type="submit">Add size</button>
      </form>
    </details>
  )
}

export default AddProduct