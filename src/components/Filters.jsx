import { SEGMENTS } from '../data/data'
import { Search } from './Icons'

export default function Filters({ id, segment, onSegment, query, onQuery, placeholder, segments = SEGMENTS }) {
  return (
    <div className="filters">
      <div className="chips" role="group" aria-label="Type of bike">
        {['All', ...segments].map((s) => (
          <button key={s} type="button" className="chip" aria-pressed={segment === s} onClick={() => onSegment(s)}>{s}</button>
        ))}
      </div>
      <label className="search" htmlFor={id}>
        <Search size={18} />
        <input id={id} type="search" value={query} onChange={(e) => onQuery(e.target.value)} placeholder={placeholder} aria-label={placeholder} />
      </label>
    </div>
  )
}
