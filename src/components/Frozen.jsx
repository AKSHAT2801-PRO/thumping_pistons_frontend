import { useEffect, useState } from 'react'
import { Lock } from './Icons'

/* A frosted, locked control. Hover, focus or tap swaps the label for "Coming soon". */
export default function Frozen({ children, className = '', icon = true }) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (!on) return
    const t = setTimeout(() => setOn(false), 1800)
    return () => clearTimeout(t)
  }, [on])
  return (
    <button type="button" className={`frozen ${className}`} aria-disabled="true" data-on={on || undefined} onClick={() => setOn(true)}>
      <span className="frozen-face">{icon && <Lock size={16} />}{children}</span>
      <span className="frozen-soon">Coming soon</span>
    </button>
  )
}
