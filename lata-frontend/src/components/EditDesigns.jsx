import { useEffect, useState } from 'react'
import { adminFetch } from '../api.js'

const INPUT = 'mt-1 w-full rounded-lg border border-blush bg-white px-3 py-2'

function EditDesigns({ auth, version, onChanged }) {
  const [designs, setDesigns] = useState([])
  const [message, setMessage] = useState('')

  useEffect(() => {
    adminFetch('/api/admin/designs', auth)
      .then(setDesigns)
      .catch((err) => setMessage(err.message))
  }, [auth, version])

  async function save(event, code) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)

    try {
      await adminFetch(`/api/admin/designs/${code}`, auth, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: data.get('title').trim(),
          description: data.get('description').trim() || null,
          priceInr: data.get('price') ? Number(data.get('price')) : null,
          featured: data.get('featured') === 'on',
          active: data.get('active') === 'on',
        }),
      })
      setMessage(`${code} saved.`)
      onChanged()
    } catch (err) {
      setMessage(err.message)
    }
  }

  return (
    <details className="mb-4 rounded-2xl border border-blush bg-white p-4">
      <summary className="cursor-pointer font-medium">Edit designs</summary>

      {message && <p className="mt-2 text-sm text-berry-dark" role="status">{message}</p>}

      {designs.map((design) => (
        <details className="mt-3 border-t border-blush pt-3 text-sm" key={design.designCode}>
          <summary className="cursor-pointer">
            {design.designCode} · {design.title}
            {!design.active && <span className="ml-2 text-berry-dark">(hidden)</span>}
          </summary>

          <form className="mt-3 space-y-3" onSubmit={(event) => save(event, design.designCode)}>
            <label className="block">
              Title
              <input className={INPUT} name="title" defaultValue={design.title} maxLength={100} required />
            </label>
            <label className="block">
              Description
              <textarea
                className={INPUT}
                name="description"
                defaultValue={design.description ?? ''}
                maxLength={500}
                rows={3}
              />
            </label>
            <label className="block">
              Price in ₹ (blank = the service's starting price)
              <input className={INPUT} name="price" type="number" min="1" step="0.01" defaultValue={design.priceInr ?? ''} />
            </label>
            <label className="flex items-center gap-2">
              <input name="featured" type="checkbox" defaultChecked={design.featured} />
              Show on the home page
            </label>
            <label className="flex items-center gap-2">
              <input name="active" type="checkbox" defaultChecked={design.active} />
              Visible on the website
            </label>
            <button className="button" type="submit">Save</button>
          </form>
        </details>
      ))}
    </details>
  )
}

export default EditDesigns