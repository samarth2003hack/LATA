import { Link } from 'react-router'
import { rupees } from '../api.js'

function DesignCard({ design }) {
  return (
    <Link className="card" to={`/designs/${design.designCode}`}>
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
  )
}

export default DesignCard