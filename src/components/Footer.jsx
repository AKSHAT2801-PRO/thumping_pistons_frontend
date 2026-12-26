import { Link } from 'react-router-dom'
import { SITE } from '../data/data'
import Frozen from './Frozen'
import { Instagram, YouTube } from './Icons'
import { Emblem } from './Logo'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <Emblem className="footer-logo" />
        <div>
          <p className="footer-line">{SITE.tagline}</p>
          <p className="muted">Specs and prices checked in {SITE.numbersChecked}. They change often, so confirm with a dealer before you buy.</p>
        </div>
        <nav aria-label="Footer">
          <Link to="/compare">Compare</Link>
          <Link to="/bikes">Know your bike</Link>
          <Link to="/about">About</Link>
          <Frozen>Shop</Frozen>
        </nav>
        <div className="footer-social">
          <a href={SITE.youtube} target="_blank" rel="noreferrer"><YouTube />YouTube</a>
          <a href={SITE.instagram} target="_blank" rel="noreferrer"><Instagram />Instagram</a>
        </div>
      </div>
    </footer>
  )
}
