import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router-dom'
import App from './App'
import { SettingsProvider } from './context/Settings'
import './styles/base.css'
import './styles/components.css'
import './styles/pages.css'

/* VITE_EMBED=1 builds a copy that keeps its own navigation, for embedded previews. */
const embed = import.meta.env.VITE_EMBED === '1'
const Router = embed ? MemoryRouter : BrowserRouter
const routerProps = embed ? {} : { basename: import.meta.env.BASE_URL }

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router {...routerProps}>
      <SettingsProvider>
        <App />
      </SettingsProvider>
    </Router>
  </StrictMode>,
)
