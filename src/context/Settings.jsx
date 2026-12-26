import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const KEY = 'tp-settings'
const DEFAULTS = { mode: 'dark', motion: true }
const Context = createContext(null)

function load() {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || '{}') }
  } catch {
    return DEFAULTS
  }
}

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(load)

  useEffect(() => {
    const root = document.documentElement
    root.dataset.mode = settings.mode
    root.toggleAttribute('data-still', !settings.motion)
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', settings.mode === 'light' ? '#ece1cb' : '#0c0a09')
    try {
      localStorage.setItem(KEY, JSON.stringify(settings))
    } catch {
      /* Private mode: the choice lasts until the tab is closed. */
    }
  }, [settings])

  const value = useMemo(() => ({ ...settings, set: (change) => setSettings((s) => ({ ...s, ...change })) }), [settings])
  return <Context.Provider value={value}>{children}</Context.Provider>
}

export const useSettings = () => useContext(Context)
