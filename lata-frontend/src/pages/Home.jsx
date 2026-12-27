import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { getJson } from '../api.js'
import DesignCard from '../components/DesignCard.jsx'

const PROMISES = ['Custom Stitching', 'Cash on Delivery', 'Made for You']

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
          <Link className="button" to="/designs">Bridal &amp; Custom</Link>
          <Link className="button outline" to="/shop">Ready to Wear</Link>
        </div>
      </section>

      <ul className="mt-3 grid grid-cols-3 gap-2 rounded-2xl bg-white p-3 text-center text-xs font-medium">
        {PROMISES.map((promise) => (
          <li key={promise}>{promise}</li>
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