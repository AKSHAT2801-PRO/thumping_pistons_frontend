import { LOGO } from './logoPaths'

const flat = (v) => (Array.isArray(v) ? v.join('') : v)
const FULL = Object.values(LOGO).map(flat).join('')
const MARK = LOGO.T + LOGO.P

export const Emblem = (props) => (
  <svg viewBox="54 92 1146 1012" role="img" aria-label="Thumping Pistons logo" {...props}>
    <path fill="currentColor" fillRule="evenodd" d={FULL} />
  </svg>
)

export const Monogram = (props) => (
  <svg viewBox="380 425 490 290" aria-hidden="true" {...props}>
    <path fill="currentColor" fillRule="evenodd" d={MARK} />
  </svg>
)

/* One part of the emblem on its own, used on the About page */
export function EmblemPart({ parts, viewBox }) {
  return (
    <svg viewBox={viewBox} aria-hidden="true">
      <path fill="currentColor" fillRule="evenodd" d={parts.map((p) => flat(LOGO[p])).join('')} />
    </svg>
  )
}
