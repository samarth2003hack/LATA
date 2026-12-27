import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { getJson } from '../api.js'
import DesignCard from '../components/DesignCard.jsx'
import Icon from '../components/Icon.jsx'

const PROMISES = [
  { label: 'Custom Stitching', icon: 'scissors' },
  { label: 'Cash on Delivery', icon: 'cash' },
  { label: 'Made for You', icon: 'heart' },
]

function Home() {
  const [featured, setFeatured] = useState([])

  useEffect(() => {
    const controller = new AbortController()

    getJson('/api/designs?featured=true', controller.signal)
      .then(setFeatured)
      .catch(() => {}) // the rest of the page still works without this

    return () => controller.abort()
  }, [])

  return (
    <>
      <section className="hero">
        <h1>Crafted to Make You Shine</h1>
        <p>Bridal blouses, Aari work, embroidery and ready-to-wear.</p>
        <div className="actions">
          <Link className="button inline-flex items-center gap-2" to="/designs">
            <Icon name="scissors" />
            Bridal &amp; Custom
          </Link>
          <Link className="button outline inline-flex items-center gap-2" to="/shop">
            <Icon name="hanger" />
            Ready to Wear
          </Link>
          <Link className="button outline inline-flex items-center gap-2" to="/services">
            <Icon name="heart" />
            Work on Your Saree
          </Link>
        </div>
      </section>

      <ul className="mt-3 grid grid-cols-3 gap-2 rounded-2xl bg-white p-3 text-center text-xs font-medium">
        {PROMISES.map((promise) => (
          <li className="flex flex-col items-center gap-1" key={promise.label}>
            <Icon name={promise.icon} className="h-6 w-6 text-berry" />
            {promise.label}
          </li>
        ))}
      </ul>

      {featured.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-3 text-2xl font-bold">Featured Designs</h2>
          <div className="grid">
            {featured.map((design) => (
              <DesignCard key={design.designCode} design={design} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}

export default Home