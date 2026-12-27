import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { getJson, rupees } from '../api.js'
import { useBag } from '../bag/useBag.js'
import Icon from '../components/Icon.jsx'

function ProductDetails() {
  const { id } = useParams()
  const { addItem } = useBag()
  const [result, setResult] = useState(null)
  const [sku, setSku] = useState('')
  const [added, setAdded] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    getJson(`/api/products/${encodeURIComponent(id)}`, controller.signal)
      .then((product) => setResult({ id, product }))
      .catch((err) => {
        if (err.name !== 'AbortError') setResult({ id, error: true })
      })

    return () => controller.abort()
  }, [id])

  const current = result?.id === id ? result : null

  if (!current) return <p>Loading...</p>
  if (current.error) {
    return <p>We couldn't load this item. <Link to="/shop">Back to the shop</Link></p>
  }

  const { product } = current
  const { variants } = product
  const selected =
    variants.find((v) => v.sku === sku) ?? variants.find((v) => v.inStock) ?? variants[0]
  const colors = [...new Set(variants.map((v) => v.color))]

  function choose(nextSku) {
    setSku(nextSku)
    setAdded(false)
  }

  function chooseColor(color) {
    const options = variants.filter((v) => v.color === color)
    choose((options.find((v) => v.inStock) ?? options[0]).sku)
  }

  return (
    <article className="details">
      <div className="card-image">
        {product.imageUrl
          ? <img src={product.imageUrl} alt={product.name} />
          : <span>{product.category}</span>}
      </div>

      <div>
        <h1>{product.name}</h1>
        <p className="price big">{rupees(selected.priceInr)}</p>
        {product.description && <p>{product.description}</p>}

        <p className="mb-2 text-sm font-medium">Colour</p>
        <div className="chips">
          {colors.map((color) => (
            <button
              key={color}
              className={color === selected.color ? 'chip active capitalize' : 'chip capitalize'}
              onClick={() => chooseColor(color)}
            >
              {color}
            </button>
          ))}
        </div>

        <p className="mb-2 text-sm font-medium">Size</p>
        <div className="chips">
          {variants
            .filter((v) => v.color === selected.color)
            .map((v) => (
              <button
                key={v.sku}
                className={`${v.sku === selected.sku ? 'chip active' : 'chip'} disabled:line-through disabled:opacity-40`}
                disabled={!v.inStock}
                onClick={() => choose(v.sku)}
              >
                {v.size}
              </button>
            ))}
        </div>

        {selected.fewLeft && <p className="mb-3 text-sm text-berry-dark">Only a few left</p>}

        <button
          className="button inline-flex items-center gap-2 disabled:opacity-40"
          disabled={!selected.inStock}
          onClick={() => {
            addItem({
              key: `rtw-${selected.sku}`,
              type: 'rtw',
              sku: selected.sku,
              title: product.name,
              priceInr: selected.priceInr,
              size: selected.size,
              color: selected.color,
            })
            setAdded(true)
          }}
        >
          <Icon name="bag" />
          {selected.inStock ? 'Add to bag' : 'Sold out'}
        </button>

        {added && <p className="mt-3 text-berry-dark">Added to your bag.</p>}
      </div>
    </article>
  )
}

export default ProductDetails