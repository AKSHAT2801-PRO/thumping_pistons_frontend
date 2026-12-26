import { Link, NavLink } from 'react-router-dom'
import { SITE } from '../data/data'
import Frozen from './Frozen'
import { Bike, Home, Info, Instagram, Swap, YouTube } from './Icons'
import { Monogram } from './Logo'
import SettingsMenu from './SettingsMenu'

const LINKS = [
  { to: '/compare', label: 'Compare', short: 'Compare', icon: Swap },
  { to: '/bikes', label: 'Know your bike', short: 'Bikes', icon: Bike },
  { to: '/about', label: 'About', short: 'About', icon: Info },
]

export default function Nav() {
  return (
    <>
      <header className="nav glass">
        <Link to="/" className="brand" aria-label="Thumping Pistons, home">
          <Monogram className="brand-mark" />
          <span>Thumping Pistons</span>
        </Link>
        <nav className="nav-links" aria-label="Main">
          {LINKS.map((l) => <NavLink key={l.to} to={l.to}>{l.label}</NavLink>)}
          <Frozen className="nav-shop">Shop</Frozen>
        </nav>
        <div className="nav-tools">
          <a className="icon-btn" href={SITE.youtube} target="_blank" rel="noreferrer" aria-label="Thumping Pistons on YouTube"><YouTube /></a>
          <a className="icon-btn" href={SITE.instagram} target="_blank" rel="noreferrer" aria-label="Thumping Pistons on Instagram"><Instagram /></a>
          <SettingsMenu />
        </div>
      </header>

      <nav className="tabbar glass" aria-label="Main">
        <NavLink to="/" end><Home />Home</NavLink>
        {LINKS.map(({ to, short, icon: Icon }) => <NavLink key={to} to={to}><Icon />{short}</NavLink>)}
        <Frozen className="tab-shop">Shop</Frozen>
      </nav>
    </>
  )
}
