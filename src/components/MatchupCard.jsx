import { Link } from 'react-router-dom'
import { comparePath, formatDate, getBike, reelUrl, shortUrl } from '../data/helpers'
import BikeImage from './BikeImage'
import { Arrow, Instagram, YouTube } from './Icons'

export function VideoLinks({ matchup, name }) {
  return (
    <div className="video-links">
      <a className="btn" href={shortUrl(matchup)} target="_blank" rel="noreferrer" aria-label={`Watch ${name} on YouTube Shorts`}><YouTube />Short</a>
      <a className="btn" href={reelUrl(matchup)} target="_blank" rel="noreferrer" aria-label={`Watch ${name} on Instagram`}><Instagram />Reel</a>
    </div>
  )
}

export default function MatchupCard({ matchup }) {
  const a = getBike(matchup.a)
  const b = getBike(matchup.b)
  const name = `${a.name} vs ${b.name}`
  return (
    <article className="matchup glass">
      <Link to={comparePath(a.id, b.id)} className="matchup-stage" tabIndex={-1} aria-hidden="true">
        <span style={{ '--tint': a.colour }}><BikeImage bike={a} /></span>
        <span style={{ '--tint': b.colour }}><BikeImage bike={b} flip /></span>
        <b className="vs">VS</b>
      </Link>
      <div className="matchup-body">
        <h3>
          <span>{a.name}</span> <i>vs</i> <span>{b.name}</span>
        </h3>
        <p>{matchup.takeaway}</p>
        <div className="matchup-foot">
          <VideoLinks matchup={matchup} name={name} />
          <Link className="text-link" to={comparePath(a.id, b.id)} aria-label={`Full specs, ${name}`}>Specs<Arrow size={17} /></Link>
        </div>
        <time dateTime={matchup.date}>{formatDate(matchup.date)}</time>
      </div>
    </article>
  )
}
