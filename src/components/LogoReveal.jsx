import { useState } from 'react'
import { LOGO } from './logoPaths'

const P = (props) => <path fillRule="evenodd" {...props} />

/* The logo intro, rebuilt in code: pistons fire, the ring closes, the wings open,
   the peaks rise, TP lands and the name is struck letter by letter.
   Click the emblem to play it again. Timings live in styles/pages.css. */
export default function LogoReveal() {
  const [run, setRun] = useState(0)

  return (
    <button className="reveal" onClick={() => setRun((n) => n + 1)} aria-label="Thumping Pistons logo. Play the reveal again">
      <span className="reveal-disc" />
      <svg key={run} className="reveal-svg" viewBox="40 80 1174 1040" aria-hidden="true">
        <defs>
          <linearGradient id="metal" gradientUnits="userSpaceOnUse" x1="200" y1="100" x2="1050" y2="1100">
            <stop offset="0" stopColor="var(--metal-1)" />
            <stop offset=".42" stopColor="var(--metal-2)" />
            <stop offset=".62" stopColor="var(--metal-3)" />
            <stop offset="1" stopColor="var(--metal-2)" />
          </linearGradient>
          <mask id="ring-draw" maskUnits="userSpaceOnUse" x="40" y="80" width="1174" height="1040">
            <circle className="r-ringdraw" cx="627" cy="598" r="478" fill="none" stroke="#fff" strokeWidth="90" pathLength="100" />
          </mask>
        </defs>
        <circle className="r-shock" cx="627" cy="575" r="150" />
        <g fill="url(#metal)">
          <g mask="url(#ring-draw)"><P d={LOGO.ringTop + LOGO.ringBottom} /></g>
          <P className="r-wing r-wing-l" d={LOGO.wingL} />
          <P className="r-wing r-wing-r" d={LOGO.wingR} />
          <P className="r-peaks" d={LOGO.mountains} />
          <P className="r-core" d={LOGO.core} />
          <g className="r-tp"><P d={LOGO.T + LOGO.P} /></g>
          {[...LOGO.line1, ...LOGO.line2].map((d, i) => (
            <P key={i} className="r-letter" style={{ '--i': i }} d={d} />
          ))}
          <P className="r-rules" d={LOGO.rules} />
          <P className="r-pistons" d={LOGO.pistons} />
        </g>
      </svg>
    </button>
  )
}
