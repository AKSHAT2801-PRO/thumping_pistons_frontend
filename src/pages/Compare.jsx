import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import CompareTool from '../components/CompareTool'
import Filters from '../components/Filters'
import Frozen from '../components/Frozen'
import MatchupCard from '../components/MatchupCard'
import { fullName, getBike, MATCHUPS, useTitle } from '../data/helpers'

export default function Compare() {
  useTitle('Compare')
  const [params, setParams] = useSearchParams()
  const [segment, setSegment] = useState('All')
  const [query, setQuery] = useState('')

  // Opens on the newest face-off. A bike card's Compare button fills only the first slot.
  const fresh = !params.get('a') && !params.get('b')
  const valid = (id) => (getBike(id) ? id : undefined)
  const a = fresh ? MATCHUPS[0].a : valid(params.get('a'))
  const b = fresh ? MATCHUPS[0].b : valid(params.get('b'))
  const change = (x, y) => setParams(Object.fromEntries(Object.entries({ a: x, b: y }).filter(([, v]) => v)), { replace: true, preventScrollReset: true })

  const list = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
    return MATCHUPS.filter((m) => {
      const pair = [getBike(m.a), getBike(m.b)]
      const text = pair.map(fullName).join(' ').toLowerCase()
      return (segment === 'All' || pair.some((p) => p.segment === segment)) && words.every((w) => text.includes(w))
    })
  }, [segment, query])

  return (
    <div className="wrap page">
      <header className="page-head">
        <h1>Compare</h1>
        <p className="lead">Put any two bikes next to each other, or watch the face-offs we have already filmed.</p>
      </header>

      <div className="formats" role="group" aria-label="Comparison type">
        <button type="button" className="format" aria-pressed="true">1 v 1</button>
        <Frozen className="format format-soon">1 v more <small>Coming soon</small></Frozen>
      </div>

      <section id="tool" aria-label="Compare two bikes"><CompareTool a={a} b={b} onChange={change} /></section>

      <section id="videos" className="section">
        <div className="section-head"><h2>Every 1 v 1 so far</h2><p className="muted">{MATCHUPS.length} videos</p></div>
        <Filters id="find-video" segment={segment} onSegment={setSegment} query={query} onQuery={setQuery} placeholder="Find a bike" />
        {list.length ? (
          <div className="grid-3">{list.map((m) => <MatchupCard key={m.youtube} matchup={m} />)}</div>
        ) : (
          <p className="empty glass">No face-off with that bike yet. Ask for it in the comments on Instagram or YouTube.</p>
        )}
      </section>
    </div>
  )
}
