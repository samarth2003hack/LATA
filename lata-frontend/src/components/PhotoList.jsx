import { useEffect, useState } from 'react'
import { adminFetch } from '../api.js'

function PhotoList({ auth, title, path, idField, nameField }) {
  const [items, setItems] = useState([])
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    adminFetch(path, auth)
      .then(setItems)
      .catch((err) => setMessage(err.message))
  }, [path, auth])

  async function upload(item, input) {
    const file = input.files[0]
    input.value = '' // lets you pick the same file again
    if (!file) return
    if (file.size > 5 * 1024 * 1024) {
      setMessage('That photo is over 5 MB. Please choose a smaller one.')
      return
    }

    const id = item[idField]
    const body = new FormData()
    body.append('file', file)
    setBusy(true)
    setMessage('Uploading...')
    try {
      const { imageUrl } = await adminFetch(`/api/admin/${path.split('/').pop()}/${id}/image`, auth, {
        method: 'POST',
        body,
      })
      setItems((current) =>
        current.map((i) => (i[idField] === id ? { ...i, imageUrl } : i)),
      )
      setMessage(`Photo saved for ${item[nameField]}.`)
    } catch (err) {
      setMessage(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <details className="mb-4 rounded-2xl border border-blush bg-white p-4">
      <summary className="cursor-pointer font-medium">{title}</summary>

      {message && <p className="mt-2 text-sm text-berry-dark" role="status">{message}</p>}

      <ul className="mt-3 space-y-3">
        {items.map((item) => (
          <li className="flex items-center gap-3" key={item[idField]}>
            <div className="h-16 w-12 shrink-0 overflow-hidden rounded-lg bg-blush">
              {item.imageUrl && (
                <img className="h-full w-full object-cover" src={item.imageUrl} alt="" />
              )}
            </div>
            <div className="min-w-0 flex-1 text-sm">
              <p className="font-medium">{item[nameField]}</p>
              <input
                className="mt-1 w-full"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                aria-label={`Photo for ${item[nameField]}`}
                disabled={busy}
                onChange={(event) => upload(item, event.target)}
              />
            </div>
          </li>
        ))}
      </ul>
    </details>
  )
}

export default PhotoList