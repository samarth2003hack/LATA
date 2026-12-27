import { useEffect, useState } from 'react'
import { getJson, rupees } from '../api.js'

function Designs() {
  const [designs, setDesigns] = useState(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    getJson('/api/designs', controller.signal)
      .then(setDesigns)
      .catch((err) => {
        if (err.name !== 'AbortError') setError(true)
      })

    return () => controller.abort()
  }, [])

  return (
    <>
      <h1 className="page-title">Bridal &amp; Custom</h1>

      {error && <p>We couldn't load the designs. Please try again.</p>}
      {!error && !designs && <p>Loading designs...</p>}
      {designs?.length === 0 && <p>No designs yet.</p>}

      <div className="grid">
        {designs?.map((design) => (
          <article className="card" key={design.designCode}>
            <div className="card-image">
              {design.imageUrl
                ? <img src={design.imageUrl} alt={design.title} />
                : <span>{design.designCode}</span>}
            </div>
            <div className="card-body">
              <h3>{design.title}</h3>
              <p className="muted">{design.serviceName}</p>
              <p className="price">{rupees(design.priceInr)}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}

export default Designs