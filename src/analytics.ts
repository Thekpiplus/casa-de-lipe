/**
 * Google Tag Manager / Google Analytics 4, loaded only after the visitor accepts analytics cookies (PDPA).
 * Set VITE_GTM_ID (GTM-XXXXXXX) and/or VITE_GA_MEASUREMENT_ID (G-XXXXXXX) at build time; without them nothing is loaded.
 * With GTM, page views and events are pushed to the dataLayer as `{ event, ...params }` for GTM triggers.
 */
const GTM_ID: string = import.meta.env.VITE_GTM_ID ?? ''
export const GA_ID: string = import.meta.env.VITE_GA_MEASUREMENT_ID ?? ''
const hasGtm = /^GTM-[A-Z0-9]+$/.test(GTM_ID)
const hasGa = /^G-[A-Z0-9]+$/.test(GA_ID)
export const analyticsAvailable = hasGtm || hasGa

export const COOKIE_CONSENT_KEY = 'casa-cookie-consent'
export const CONSENT_CHANGED_EVENT = 'casa-consent-changed'
export type Consent = 'accepted' | 'declined'

type Gtag = (...args: unknown[]) => void
declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: Gtag
  }
}

/** What the notice asked about when the choice was made; a choice about essentials only is not analytics consent. */
const SCOPE = analyticsAvailable ? 'analytics' : 'essential'

export function readConsent(): Consent | null {
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_KEY)
    if (!raw) return null
    const { value, scope } = JSON.parse(raw) as { value?: string; scope?: string }
    if (analyticsAvailable && scope !== 'analytics') return null
    return value === 'accepted' ? 'accepted' : 'declined'
  } catch {
    return null
  }
}

export function saveConsent(value: Consent) {
  try {
    window.localStorage.setItem(
      COOKIE_CONSENT_KEY,
      JSON.stringify({ value, scope: SCOPE, at: new Date().toISOString() }),
    )
  } catch {
    // Storage blocked (private mode): the banner simply shows again next visit.
  }
  if (value === 'accepted') enableAnalytics()
  else disableAnalytics()
  window.dispatchEvent(new Event(CONSENT_CHANGED_EVENT))
}

let loaded = false
let lastPath = ''

const DENIED = { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' }
const GRANTED = { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' }

function addScript(src: string) {
  const script = document.createElement('script')
  script.async = true
  script.src = src
  document.head.appendChild(script)
}

function enableAnalytics() {
  if (!analyticsAvailable) return
  if (loaded) {
    window.gtag?.('consent', 'update', GRANTED)
    return
  }
  loaded = true
  window.dataLayer = window.dataLayer ?? []
  window.gtag = function gtag() {
    // gtag.js reads the `arguments` object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('consent', 'default', GRANTED)
  window.gtag('js', new Date())
  if (hasGa) {
    window.gtag('config', GA_ID, { send_page_view: false })
    addScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`)
  }
  if (hasGtm) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    addScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`)
  }
  lastPath = ''
  trackPageView()
}

/** Stops collection and removes the _ga cookies when consent is withdrawn. */
function disableAnalytics() {
  if (!analyticsAvailable) return
  window.gtag?.('consent', 'update', DENIED)
  if (hasGa) (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = true
  const domain = location.hostname.replace(/^www\./, '')
  for (const name of document.cookie.split(';').map((c) => c.split('=')[0].trim())) {
    if (!name.startsWith('_ga')) continue
    for (const d of ['', `; domain=${domain}`, `; domain=.${domain}`]) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`
    }
  }
}

export function initAnalytics() {
  if (readConsent() === 'accepted') enableAnalytics()
  document.addEventListener('click', trackOutboundClick, { capture: true })
}

export function trackPageView() {
  if (!loaded) return
  const path = location.pathname + location.search
  if (path === lastPath) return
  lastPath = path
  trackEvent('page_view', {
    page_location: location.href,
    page_path: path,
    page_title: document.title,
    language: document.documentElement.lang,
  })
}

export function trackEvent(name: string, params: Record<string, string | number | undefined> = {}) {
  if (!loaded || !window.gtag) return
  if (hasGa) window.gtag('event', name, params)
  if (hasGtm) window.dataLayer!.push({ event: name, ...params })
}

function trackOutboundClick(e: MouseEvent) {
  const link = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
  if (!link) return
  const href = link.href
  if (href.startsWith('tel:')) trackEvent('contact_phone', { method: 'phone' })
  else if (href.startsWith('mailto:')) trackEvent('contact_email', { method: 'email' })
  else if (/line\.me/.test(href)) trackEvent('contact_line', { method: 'line' })
  else if (/hoteliers\.guru/.test(href)) trackEvent('booking_click', { link_text: link.textContent?.trim().slice(0, 60) })
}
