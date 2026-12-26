import { Link, useParams } from 'react-router-dom'
import BikeImage from '../components/BikeImage'
import { ProsCons } from '../components/CompareTool'
import Frozen from '../components/Frozen'
import { Swap } from '../components/Icons'
import MatchupCard from '../components/MatchupCard'
import { SITE } from '../data/data'
import { comparePath, formatPower, formatPrice, formatReal, formatSeat, formatTorque, getBike, matchupsOf, SPEC_GROUPS, useTitle } from '../data/helpers'
import NotFound from './NotFound'

export default function BikeDetail() {
  const bike = getBike(useParams().id)
  useTitle(bike?.name)
  if (!bike) return <NotFound />
  const videos = matchupsOf(bike.id)
  const real = formatReal(bike)

  const headline = [
    ['Power', formatPower(bike)],
    ['Torque', formatTorque(bike)],
    ['Weight', `${bike.weight} kg`],
    real ? ['Mileage', real] : ['Claimed mileage', bike.mileage.claimed ? `${bike.mileage.claimed} kmpl` : 'Not confirmed'],
    bike.seat ? ['Seat', formatSeat(bike)] : ['Storage', `${bike.boot} litres`],
  ]

  return (
    <div className="wrap page" style={{ '--tint': bike.colour }}>
      <Link className="text-link back" to="/bikes">Back to all bikes</Link>
      <section className="detail-hero glass">
        <div className="detail-stage"><BikeImage bike={bike} /></div>
        <div className="detail-copy">
          <p className="muted">{bike.brand}, {bike.segment.toLowerCase()}</p>
          <h1>{bike.name}</h1>
          <p className="lead">{bike.summary}</p>
          <p className="price price-big">{formatPrice(bike.price)} <small>ex-showroom</small></p>
          <Link className="btn btn-main btn-big" to={comparePath(bike.id)}><Swap />Compare this bike</Link>
        </div>
        <dl className="headline">{headline.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </section>

      <div className="detail-cols">
        <section className="glass panel">
          <h2>Full specs</h2>
          <table className="spec-table single">
            <caption className="sr">{bike.name} specifications</caption>
            <tbody>
              {SPEC_GROUPS.flatMap((g) => g.rows).filter((r) => !r.only || r.only(bike)).map((r) => {
                const text = r.text(bike)
                const note = text && r.note?.(bike)
                return (
                  <tr key={r.label}>
                    <th scope="row">{r.label}</th>
                    <td>{text ?? <span className="unknown">Not confirmed</span>}{note && <small>{note}</small>}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </section>

        <div className="detail-side">
          <section className="glass panel">
            <h2>Best for</h2>
            <p className="best">{bike.bestFor}</p>
            <ProsCons bike={bike} />
          </section>
          <section className="glass panel">
            <h2>Features</h2>
            <ul className="tags">{bike.features.map((f) => <li key={f}>{f}</li>)}</ul>
          </section>
          <section className="glass panel experience">
            <h2>Write your experience</h2>
            <p className="muted">Own a {bike.name}? Soon you will be able to share your mileage, service story and advice here for other riders.</p>
            <div className="experience-form" aria-hidden="true"><i /><i /><i className="tall" /></div>
            <Frozen className="frozen-wide">Write your experience</Frozen>
          </section>
          <section className="glass panel sources">
            <h2>Where the numbers come from</h2>
            <ul>{bike.sources.map(([label, url]) => <li key={url}><a href={url} target="_blank" rel="noreferrer">{label}</a></li>)}</ul>
            <p className="muted">Checked in {SITE.numbersChecked}. Prices vary by city and variant.</p>
          </section>
        </div>
      </div>

      {videos.length > 0 && (
        <section className="section">
          <div className="section-head"><h2>{bike.name} face-offs</h2></div>
          <div className="grid-3">{videos.map((m) => <MatchupCard key={m.youtube} matchup={m} />)}</div>
        </section>
      )}
    </div>
  )
}
