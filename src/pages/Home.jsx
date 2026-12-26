import { Link } from 'react-router-dom'
import BikeImage from '../components/BikeImage'
import { Arrow, Instagram, Swap, YouTube } from '../components/Icons'
import IntroDialog from '../components/IntroDialog'
import LogoReveal from '../components/LogoReveal'
import MatchupCard from '../components/MatchupCard'
import { RIDGES } from '../components/ridges'
import { BIKES, SITE } from '../data/data'
import { formatPrice, MATCHUPS, useTitle } from '../data/helpers'

const BEAT = 'h150l10-9 10 9h26l9 13 15-92 17 124 13-45h24l12-13 13 13h101'
const LINE = `M0 100${BEAT.repeat(6)}`

export default function Home() {
  useTitle()
  return (
    <>
      <section className="hero">
        <svg className="ridges" viewBox="0 0 1600 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          {RIDGES.map((d, i) => <path key={i} d={d} className={`ridge-${i}`} />)}
        </svg>
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1>{SITE.tagline}</h1>
            <p className="lead">Bikes compared the way you would talk about them at a chai stop. Real prices, full specs and no favourites, made for Indian roads.</p>
            <div className="hero-actions">
              <Link className="btn btn-main btn-big" to="/compare"><Swap />Compare two bikes</Link>
              <IntroDialog />
            </div>
          </div>
          <div className="hero-emblem">
            <svg className="pulse" viewBox="0 0 2400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <path d={LINE} className="pulse-base" />
              <path d={LINE} className="pulse-run" pathLength="600" />
            </svg>
            <LogoReveal />
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>Latest face-offs</h2>
          <Link className="text-link" to="/compare#videos">All {MATCHUPS.length} comparisons<Arrow size={18} /></Link>
        </div>
        <div className="grid-3">{MATCHUPS.slice(0, 3).map((m) => <MatchupCard key={m.youtube} matchup={m} />)}</div>
      </section>

      <section className="section">
        <div className="wrap section-head">
          <h2>Know your bike</h2>
          <Link className="text-link" to="/bikes">All {BIKES.length} bikes<Arrow size={18} /></Link>
        </div>
        <ul className="garage" tabIndex={0} aria-label="Bikes, scroll sideways">
          {BIKES.map((b) => (
            <li key={b.id}>
              <Link className="glass" to={`/bikes/${b.id}`} style={{ '--tint': b.colour }}>
                <BikeImage bike={b} />
                <strong>{b.name}</strong>
                <span className="muted">{formatPrice(b.price)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section">
        <div className="follow">
          <a className="glass" href={SITE.youtube} target="_blank" rel="noreferrer">
            <YouTube size={44} />
            <span><strong>YouTube</strong><span className="muted">Shorts, comparisons and ride stories</span></span>
            <Arrow />
          </a>
          <a className="glass" href={SITE.instagram} target="_blank" rel="noreferrer">
            <Instagram size={44} />
            <span><strong>Instagram</strong><span className="muted">New reels first, and your votes in the comments</span></span>
            <Arrow />
          </a>
        </div>
      </section>
    </>
  )
}
