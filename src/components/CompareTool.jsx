import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { BIKES } from '../data/data'
import { comparePath, findMatchup, fullName, getBike, matchupsOf, SPEC_GROUPS, stronger } from '../data/helpers'
import BikeImage from './BikeImage'
import { Nut, Swap } from './Icons'
import { VideoLinks } from './MatchupCard'

const BRANDS = [...new Set(BIKES.map((b) => b.brand))].sort()

function Picker({ id, label, value, other, onChange, flip }) {
  const bike = getBike(value)
  return (
    <div className="pick" style={{ '--tint': bike?.colour }}>
      <div className="pick-stage">{bike ? <BikeImage bike={bike} flip={flip} /> : <span className="pick-empty">Pick a rival below</span>}</div>
      <label htmlFor={id} className="sr">{label}</label>
      <select id={id} value={value ?? ''} onChange={(e) => onChange(e.target.value)}>
        <option value="" disabled>Choose a bike</option>
        {BRANDS.map((brand) => (
          <optgroup key={brand} label={brand}>
            {BIKES.filter((b) => b.brand === brand).map((b) => <option key={b.id} value={b.id} disabled={b.id === other}>{fullName(b)}</option>)}
          </optgroup>
        ))}
      </select>
    </div>
  )
}

function Cell({ row, bike, wins }) {
  const text = row.text(bike)
  const note = text && row.note?.(bike)
  return (
    <td className={wins ? 'wins' : undefined}>
      {text ? <span>{text}{wins && <Nut />}{wins && <span className="sr"> (stronger number)</span>}</span> : <span className="unknown">Not confirmed</span>}
      {note && <small>{note}</small>}
    </td>
  )
}

export default function CompareTool({ a, b, onChange }) {
  const A = getBike(a)
  const B = getBike(b)
  const matchup = A && B && findMatchup(a, b)
  const only = A ?? B
  const rivals = only && !(A && B) ? matchupsOf(only.id).map((m) => getBike(m.a === only.id ? m.b : m.a)) : []

  return (
    <div className="tool glass">
      <div className="tool-picks">
        <Picker id="bike-a" label="First bike" value={a} other={b} onChange={(v) => onChange(v, b)} />
        <button type="button" className="vs vs-btn" onClick={() => onChange(b, a)} disabled={!A || !B} aria-label="Swap the two bikes"><b>VS</b><Swap size={18} /></button>
        <Picker id="bike-b" label="Second bike" value={b} other={a} onChange={(v) => onChange(a, v)} flip />
      </div>

      {rivals.length > 0 && (
        <div className="rivals">
          <p>We have already filmed the {only.name} against</p>
          <div className="chips">
            {rivals.map((r) => <Link key={r.id} className="chip" to={comparePath(only.id, r.id)}>{r.name}</Link>)}
          </div>
        </div>
      )}

      {A && B && (
        <>
          {matchup && (
            <div className="tool-video">
              <p>{matchup.takeaway}</p>
              <VideoLinks matchup={matchup} name={`${A.name} vs ${B.name}`} />
            </div>
          )}
          <table className="spec-table">
            <caption className="sr">{A.name} and {B.name}, side by side</caption>
            <thead>
              <tr>
                <th scope="col"><span className="sr">Spec</span></th>
                <th scope="col"><Link to={`/bikes/${A.id}`}>{A.name}</Link></th>
                <th scope="col"><Link to={`/bikes/${B.id}`}>{B.name}</Link></th>
              </tr>
            </thead>
            <tbody>
              {SPEC_GROUPS.map((group) => {
                const rows = group.rows.filter((r) => (r.only ? r.only(A) || r.only(B) : true) && (r.text(A) || r.text(B)))
                if (!rows.length) return null
                return (
                  <Fragment key={group.title}>
                    <tr className="group"><th colSpan="3" scope="colgroup">{group.title}</th></tr>
                    {rows.map((row) => {
                      const win = stronger(row, A, B)
                      return (
                        <tr key={row.label}>
                          <th scope="row">{row.label}</th>
                          <Cell row={row} bike={A} wins={win === 0} />
                          <Cell row={row} bike={B} wins={win === 1} />
                        </tr>
                      )
                    })}
                  </Fragment>
                )
              })}
            </tbody>
          </table>
          <p className="legend"><Nut />marks the stronger number. It is not a verdict: ride both before you decide.</p>
          <div className="both">
            {[A, B].map((bike) => (
              <section key={bike.id}>
                <h3>Take the {bike.name} if</h3>
                <p className="best">{bike.bestFor}</p>
                <ProsCons bike={bike} />
              </section>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export function ProsCons({ bike }) {
  return (
    <div className="proscons">
      <ul className="pros" aria-label="Good">{bike.pros.map((t) => <li key={t}>{t}</li>)}</ul>
      <ul className="cons" aria-label="Not so good">{bike.cons.map((t) => <li key={t}>{t}</li>)}</ul>
    </div>
  )
}
