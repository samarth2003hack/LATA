import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { getJson, rupees } from '../api.js'

const FILTERS = [
  { value: '', label: 'All' },
  { value: 'blouse_stitching', label: 'Blouses' },
  { value: 'aari_work', label: 'Aari Work' },
  { value: 'embroidery', label: 'Embroidery' },
]

function Designs() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') ?? ''
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    const query = category ? `?category=${encodeURIComponent(category)}` : ''

    getJson(`/api/designs${query}`, controller.signal)
      .then((designs) => setResult({ category, designs }))
      .catch((err) => {
        if (err.name !== 'AbortError') setResult({ category, error: true })
      })

    return () => controller.abort()
  }, [category])

  // Ignore an old answer that belongs to a different filter
  const current = result?.category === category ? result : null
  const designs = current?.designs

  return (
    <>
      <h1 className="page-title">Bridal &amp; Custom</h1>

      <div className="chips">
        {FILTERS.map((filter) => (
          <button
            key={filter.value}
            className={filter.value === category ? 'chip active' : 'chip'}
            onClick={() => setParams(filter.value ? { category: filter.value } : {})}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {current?.error && <p>We couldn't load the designs. Please try again.</p>}
      {!current && <p>Loading designs...</p>}
      {designs?.length === 0 && <p>No designs in this category yet.</p>}

      <div className="grid">
        {designs?.map((design) => (
          <Link className="card" key={design.designCode} to={`/designs/${design.designCode}`}>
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
          </Link>
        ))}
      </div>
    </>
  )
}

export default Designs