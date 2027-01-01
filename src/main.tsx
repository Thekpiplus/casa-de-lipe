import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { initAnalytics } from './analytics'
import App, { routerReady } from './App.tsx'
import { loadLanguage } from './i18n/dictionaries'
import { langFromPath } from './i18n/paths'
import { pageLoaders } from './routes'
import './fonts.css'
import './index.css'

initAnalytics()

Promise.all([loadLanguage(langFromPath(location.pathname)), routerReady()]).then(() => {
  hydrateRoot(
    document.getElementById('root')!,
    <StrictMode>
      <App />
    </StrictMode>,
  )

  // Fetch the other pages after the visitor interacts, so the first load stays free for LCP.
  const prefetch = () => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1))
    idle(() => pageLoaders.forEach((load) => void load()))
  }
  const arm = () => {
    window.removeEventListener('pointerdown', arm)
    window.removeEventListener('keydown', arm)
    prefetch()
    void import('./webmcp').then((mod) => mod.registerWebMcpTools())
  }
  window.addEventListener('pointerdown', arm, { once: true, passive: true })
  window.addEventListener('keydown', arm, { once: true })
})
