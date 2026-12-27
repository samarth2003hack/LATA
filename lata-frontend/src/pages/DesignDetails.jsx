import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { getJson, rupees } from '../api.js'

const WHATSAPP = import.meta.env.VITE_WHATSAPP_NUMBER

function DesignDetails() {
  const { code } = useParams()
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    getJson(`/api/designs/${encodeURIComponent(code)}`, controller.signal)
      .then((design) => setResult({ code, design }))
      .catch((err) => {
        if (err.name !== 'AbortError') setResult({ code, error: true })
      })

    return () => controller.abort()
  }, [code])

  const current = result?.code === code ? result : null

  if (!current) return <p>Loading design...</p>
  if (current.error) {
    return (
      <p>
        We couldn't load this design. <Link to="/designs">See all designs</Link>
      </p>
    )
  }

  const { design } = current
  const message = `Hi LATA, I'm interested in design ${design.designCode} (${design.title}).`

  return (
    <article className="details">
      <div className="card-image">
        {design.imageUrl
          ? <img src={design.imageUrl} alt={design.title} />
          : <span>{design.designCode}</span>}
      </div>

      <div>
        <h1>{design.title}</h1>
        <p className="muted">{design.serviceName} · {design.designCode}</p>
        <p className="price big">{rupees(design.priceInr)}</p>
        {design.description && <p>{design.description}</p>}

        {WHATSAPP && (
          <a
            className="button"
            href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noreferrer"
          >
            Ask on WhatsApp
          </a>
        )}
      </div>
    </article>
  )
}

export default DesignDetails