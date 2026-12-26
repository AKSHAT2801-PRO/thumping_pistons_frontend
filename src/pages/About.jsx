import { Link } from 'react-router-dom'
import { Instagram, YouTube } from '../components/Icons'
import { Emblem, EmblemPart } from '../components/Logo'
import { SITE } from '../data/data'
import { useTitle } from '../data/helpers'

const BADGE = [
  { title: 'The peaks', text: 'For the road trips that start as a joke in a group chat and end above the clouds.', parts: ['mountains'], viewBox: '240 180 780 230' },
  { title: 'The wings', text: 'For the feeling when the traffic ends, the road opens and the helmet goes quiet.', parts: ['wingL', 'T', 'P', 'wingR'], viewBox: '50 420 1150 300' },
  { title: 'The pistons', text: 'For the thump. Every engine has its own, and every owner can pick it out from a street away.', parts: ['pistons', 'rules'], viewBox: '380 905 490 145' },
]

const RULES = [
  ['No favourites', 'Both bikes get the same screen time, the same number of strengths and the same number of complaints. You pick the winner in the comments.'],
  ['Numbers with an address', 'Specs come from makers, road tests and owner reviews. Every bike page lists where its figures were checked.'],
  ['The five-year view', 'A showroom price is only the start. Fuel, service gaps, warranty and the nearest workshop matter just as much.'],
  ['Honest gaps', 'When a figure is not confirmed, we say so. A blank is better than a guess.'],
]

export default function About() {
  useTitle('About')
  return (
    <div className="wrap page about">
      <section className="about-hero">
        <div>
          <h1>Two wheels, one honest opinion at a time</h1>
          <p className="lead">Thumping Pistons is a home for people who slow down when a good bike goes past. We compare motorcycles and scooters sold in India, explain how they work and follow the roads they are built for.</p>
          <p className="lead">The channel began with ride clips and a simple belief: {SITE.tagline.toLowerCase()}. Every thump has a story. Some are about mountains, some are about mileage, and most are about choosing the right bike without regretting it later.</p>
        </div>
        <Emblem className="about-emblem" />
      </section>

      <section className="section">
        <h2>How we compare</h2>
        <dl className="rules glass">{RULES.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </section>

      <section className="section">
        <h2>What the badge says</h2>
        <div className="grid-3 badge">
          {BADGE.map((b) => (
            <article key={b.title} className="glass">
              <EmblemPart parts={b.parts} viewBox={b.viewBox} />
              <h3>{b.title}</h3>
              <p>{b.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section about-end">
        <h2>Have a bike in mind?</h2>
        <p className="lead">Tell us in the comments which two bikes you are stuck between. The next face-off could be yours.</p>
        <div className="hero-actions">
          <a className="btn btn-main btn-big" href={SITE.instagram} target="_blank" rel="noreferrer"><Instagram />Instagram</a>
          <a className="btn btn-big" href={SITE.youtube} target="_blank" rel="noreferrer"><YouTube />YouTube</a>
          <Link className="btn btn-big" to="/compare">See the comparisons</Link>
        </div>
      </section>
    </div>
  )
}
