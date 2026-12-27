import { Link } from 'react-router'

function Home() {
  return (
    <section className="hero">
      <h1>Crafted to Make You Shine</h1>
      <p>Bridal blouses, Aari work, embroidery and ready-to-wear.</p>
      <div className="actions">
        <Link className="button" to="/designs">Bridal &amp; Custom</Link>
        <Link className="button outline" to="/shop">Ready to Wear</Link>
      </div>
    </section>
  )
}

export default Home