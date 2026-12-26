import { useEffect, useRef, useState } from 'react'
import { useSettings } from '../context/Settings'
import { Gear, Moon, Sun } from './Icons'

export default function SettingsMenu() {
  const [open, setOpen] = useState(false)
  const { mode, motion, set } = useSettings()
  const box = useRef(null)
  const button = useRef(null)

  useEffect(() => {
    if (!open) return
    const away = (e) => !box.current.contains(e.target) && setOpen(false)
    const esc = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current.focus()
    }
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('pointerdown', away)
      document.removeEventListener('keydown', esc)
    }
  }, [open])

  return (
    <div className="settings" ref={box}>
      <button ref={button} type="button" className="icon-btn" aria-label="Settings" aria-expanded={open} aria-controls="settings-panel" onClick={() => setOpen(!open)}>
        <Gear />
      </button>
      {open && (
        <div className="settings-panel" id="settings-panel" role="group" aria-label="Settings">
          <p className="settings-title">Settings</p>
          <div className="settings-row">
            <span>Theme</span>
            <div className="switch2" role="group" aria-label="Theme">
              <button type="button" aria-pressed={mode === 'dark'} onClick={() => set({ mode: 'dark' })}><Moon size={16} />Dark</button>
              <button type="button" aria-pressed={mode === 'light'} onClick={() => set({ mode: 'light' })}><Sun size={16} />Light</button>
            </div>
          </div>
          <div className="settings-row">
            <span>Animations</span>
            <div className="switch2" role="group" aria-label="Animations">
              <button type="button" aria-pressed={motion} onClick={() => set({ motion: true })}>On</button>
              <button type="button" aria-pressed={!motion} onClick={() => set({ motion: false })}>Off</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
