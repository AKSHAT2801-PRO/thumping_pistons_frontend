import { useMemo, useState } from 'react'
import BikeCard from '../components/BikeCard'
import Filters from '../components/Filters'
import { BIKES } from '../data/data'
import { fullName, useTitle } from '../data/helpers'

export default function Bikes() {
  useTitle('Know your bike')
  const [segment, setSegment] = useState('All')
  const [query, setQuery] = useState('')
  const list = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
    return BIKES.filter((b) => (segment === 'All' || b.segment === segment) && words.every((w) => fullName(b).toLowerCase().includes(w)))
  }, [segment, query])

  return (
    <div className="wrap page">
      <header className="page-head">
        <h1>Know your bike</h1>
        <p className="lead">Every bike that has starred in our videos, with its price, specs, strengths and weak spots.</p>
      </header>
      <Filters id="find-bike" segment={segment} onSegment={setSegment} query={query} onQuery={setQuery} placeholder="Find a bike" />
      {list.length ? (
        <div className="grid-3">{list.map((b) => <BikeCard key={b.id} bike={b} />)}</div>
      ) : (
        <p className="empty glass">That bike is not in the garage yet.</p>
      )}
    </div>
  )
}
