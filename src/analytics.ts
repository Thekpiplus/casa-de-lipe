/**
 * Google Analytics 4, loaded only after the visitor accepts analytics cookies (PDPA).
 * Set VITE_GA_MEASUREMENT_ID (e.g. G-XXXXXXX) at build time; without it nothing is loaded.
 */
export const GA_ID: string = import.meta.env.VITE_GA_MEASUREMENT_ID ?? ''
export const analyticsAvailable = /^G-[A-Z0-9]+$/.test(GA_ID)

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

function enableAnalytics() {
  if (!analyticsAvailable || loaded) return
  loaded = true
  window.dataLayer = window.dataLayer ?? []
  window.gtag = function gtag() {
    // gtag.js reads the `arguments` object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID, { send_page_view: false })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(script)
  lastPath = ''
  trackPageView()
}

/** Stops collection and removes the _ga cookies when consent is withdrawn. */
function disableAnalytics() {
  if (!analyticsAvailable) return
  ;(window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = true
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
  if (!loaded || !window.gtag) return
  const path = location.pathname + location.search
  if (path === lastPath) return
  lastPath = path
  window.gtag('event', 'page_view', {
    page_location: location.href,
    page_path: path,
    page_title: document.title,
    language: document.documentElement.lang,
  })
}

export function trackEvent(name: string, params: Record<string, string | number | undefined> = {}) {
  if (!loaded || !window.gtag) return
  window.gtag('event', name, params)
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
