import { Link } from 'react-router-dom'
import { comparePath, formatPower, formatPrice, formatTorque } from '../data/helpers'
import BikeImage from './BikeImage'
import Frozen from './Frozen'
import { Swap } from './Icons'

export default function BikeCard({ bike }) {
  return (
    <article className="bike-card glass" style={{ '--tint': bike.colour }}>
      <Link className="bike-stage" to={`/bikes/${bike.id}`} tabIndex={-1} aria-hidden="true"><BikeImage bike={bike} /></Link>
      <div className="bike-body">
        <p className="muted">{bike.brand}</p>
        <h3><Link to={`/bikes/${bike.id}`}>{bike.name}</Link></h3>
        <p className="price">{formatPrice(bike.price)} <small>ex-showroom</small></p>
        <dl className="mini-specs">
          <div><dt>Power</dt><dd>{formatPower(bike)}</dd></div>
          <div><dt>Torque</dt><dd>{formatTorque(bike)}</dd></div>
          <div><dt>Weight</dt><dd>{bike.weight} kg</dd></div>
          <div><dt>Tank</dt><dd>{bike.tank} L</dd></div>
        </dl>
        <div className="card-actions">
          <Link className="btn" to={`/bikes/${bike.id}`} aria-label={`All details of the ${bike.name}`}>All details</Link>
          <Link className="btn btn-main" to={comparePath(bike.id)} aria-label={`Compare the ${bike.name}`}><Swap size={18} />Compare</Link>
        </div>
        <Frozen className="frozen-wide">Write your experience</Frozen>
      </div>
    </article>
  )
}
