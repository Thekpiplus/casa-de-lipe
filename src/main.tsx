import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { initAnalytics } from './analytics'
import App, { routerReady } from './App.tsx'
import { loadLanguage } from './i18n/dictionaries'
import { langFromPath } from './i18n/paths'
import { pageLoaders } from './routes'
import { registerWebMcpTools } from './webmcp'
import './index.css'

registerWebMcpTools()
initAnalytics()

Promise.all([loadLanguage(langFromPath(location.pathname)), routerReady()]).then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )

  // Fetch the other pages while the browser is idle so later clicks open instantly.
  const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 2000))
  idle(() => pageLoaders.forEach((load) => void load()))
})
