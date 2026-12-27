import { useEffect, useState } from 'react'
import { adminFetch, getJson } from '../api.js'

function DesignPhotos({ auth }) {
  const [designs, setDesigns] = useState([])
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    getJson('/api/designs')
      .then(setDesigns)
      .catch(() => setMessage('Could not load the designs.'))
  }, [])

  async function upload(code, input) {
    const file = input.files[0]
    input.value = '' // lets you pick the same file again
    if (!file) return
    if (file.size > 5 * 1024 * 1024) {
      setMessage('That photo is over 5 MB. Please choose a smaller one.')
      return
    }

    const body = new FormData()
    body.append('file', file)
    setBusy(true)
    setMessage('Uploading...')
    try {
      const { imageUrl } = await adminFetch(`/api/admin/designs/${code}/image`, auth, {
        method: 'POST',
        body,
      })
      setDesigns((current) =>
        current.map((d) => (d.designCode === code ? { ...d, imageUrl } : d)),
      )
      setMessage(`Photo saved for ${code}.`)
    } catch (err) {
      setMessage(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <details className="mb-4 rounded-2xl border border-blush bg-white p-4">
      <summary className="cursor-pointer font-medium">Design photos</summary>

      {message && <p className="mt-2 text-sm text-berry-dark" role="status">{message}</p>}

      <ul className="mt-3 space-y-3">
        {designs.map((design) => (
          <li className="flex items-center gap-3" key={design.designCode}>
            <div className="h-16 w-12 shrink-0 overflow-hidden rounded-lg bg-blush">
              {design.imageUrl && (
                <img className="h-full w-full object-cover" src={design.imageUrl} alt="" />
              )}
            </div>
            <div className="min-w-0 flex-1 text-sm">
              <p className="font-medium">{design.designCode}</p>
              <p className="muted">{design.title}</p>
              <input
                className="mt-1 w-full"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                aria-label={`Photo for ${design.designCode}`}
                disabled={busy}
                onChange={(event) => upload(design.designCode, event.target)}
              />
            </div>
          </li>
        ))}
      </ul>
    </details>
  )
}

export default DesignPhotos