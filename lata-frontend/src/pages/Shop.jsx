import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { getJson, rupees } from '../api.js'

const FILTERS = [
  { value: '', label: 'All' },
  { value: 'kurti', label: 'Kurtis' },
  { value: 'saree', label: 'Sarees' },
  { value: 'blouse', label: 'Blouses' },
]

function Shop() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') ?? ''
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    const query = category ? `?category=${encodeURIComponent(category)}` : ''

    getJson(`/api/products${query}`, controller.signal)
      .then((products) => setResult({ category, products }))
      .catch((err) => {
        if (err.name !== 'AbortError') setResult({ category, error: true })
      })

    return () => controller.abort()
  }, [category])

  const current = result?.category === category ? result : null
  const products = current?.products

  return (
    <>
      <h1 className="page-title">Ready to Wear</h1>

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

      {current?.error && <p>We couldn't load the shop. Please try again.</p>}
      {!current && <p>Loading...</p>}
      {products?.length === 0 && <p>No items in this category yet.</p>}

      <div className="grid">
        {products?.map((product) => {
          const lowest = Math.min(...product.variants.map((v) => v.priceInr))
          const soldOut = !product.variants.some((v) => v.inStock)

          return (
            <Link className="card" key={product.id} to={`/shop/${product.id}`}>
              <div className="card-image">
                {product.imageUrl
                  ? <img src={product.imageUrl} alt={product.name} />
                  : <span className="px-2 text-center">{product.category}</span>}
              </div>
              <div className="card-body">
                <h3>{product.name}</h3>
                <p className="price">
                  {soldOut ? 'Sold out' : `From ${rupees(lowest)}`}
                </p>
              </div>
            </Link>
          )
        })}
      </div>
    </>
  )
}

export default Shop