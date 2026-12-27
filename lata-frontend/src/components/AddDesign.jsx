import { useEffect, useState } from 'react'
import { adminFetch, getJson } from '../api.js'

const INPUT = 'mt-1 w-full rounded-lg border border-blush bg-white px-3 py-2'

function AddDesign({ auth, onCreated }) {
  const [services, setServices] = useState([])
  const [message, setMessage] = useState('')

  useEffect(() => {
    getJson('/api/services')
      .then(setServices)
      .catch(() => setMessage('Could not load the services.'))
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const designCode = data.get('designCode').trim().toUpperCase()

    try {
      await adminFetch('/api/admin/designs', auth, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          designCode,
          serviceId: Number(data.get('serviceId')),
          title: data.get('title').trim(),
          description: data.get('description').trim() || null,
          priceInr: data.get('price') ? Number(data.get('price')) : null,
          featured: data.get('featured') === 'on',
        }),
      })
      form.reset()
      setMessage(`${designCode} added. You can now add its photo.`)
      onCreated()
    } catch (err) {
      setMessage(err.message)
    }
  }

  return (
    <details className="mb-4 rounded-2xl border border-blush bg-white p-4">
      <summary className="cursor-pointer font-medium">Add a design</summary>

      {message && <p className="mt-2 text-sm text-berry-dark" role="status">{message}</p>}

      <form className="mt-3 space-y-3 text-sm" onSubmit={handleSubmit}>
        <label className="block">
          Design code (for example LAT-BR02)
          <input
            className={INPUT}
            name="designCode"
            pattern="[Ll][Aa][Tt]-[A-Za-z]{2}[0-9]{2,3}"
            required
          />
        </label>
        <label className="block">
          Service
          <select className={INPUT} name="serviceId" required>
            {services.map((service) => (
              <option key={service.id} value={service.id}>{service.name}</option>
            ))}
          </select>
        </label>
        <label className="block">
          Title
          <input className={INPUT} name="title" maxLength={100} required />
        </label>
        <label className="block">
          Description (optional)
          <textarea className={INPUT} name="description" maxLength={500} rows={3} />
        </label>
        <label className="block">
          Price in ₹ (blank = the service's starting price)
          <input className={INPUT} name="price" type="number" min="1" />
        </label>
        <label className="flex items-center gap-2">
          <input name="featured" type="checkbox" />
          Show on the home page
        </label>
        <button className="button" type="submit">Add design</button>
      </form>
    </details>
  )
}

export default AddDesign