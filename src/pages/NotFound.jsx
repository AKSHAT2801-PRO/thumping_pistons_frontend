import { Link } from 'react-router-dom'
import { useTitle } from '../data/helpers'

export default function NotFound() {
  useTitle('Wrong turn')
  return (
    <div className="wrap page about-end">
      <h1>Wrong turn</h1>
      <p className="lead">This road does not go anywhere yet.</p>
      <div className="hero-actions"><Link className="btn btn-main btn-big" to="/">Back to home</Link><Link className="btn btn-big" to="/bikes">See the bikes</Link></div>
    </div>
  )
}
