import { useEffect, useState } from 'react'
import { Link } from '../i18n/LocalLink'
import { useT } from '../i18n/useT'

export const COOKIE_CONSENT_KEY = 'casa-cookie-consent'

function readConsent() {
  try {
    return window.localStorage.getItem(COOKIE_CONSENT_KEY)
  } catch {
    return null
  }
}

function saveConsent(value: 'accepted' | 'dismissed') {
  try {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify({ value, at: new Date().toISOString() }))
  } catch {
    // Storage blocked (private mode): the banner simply shows again next visit.
  }
}

export function CookieBanner() {
  const { t } = useT()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!readConsent()) setOpen(true)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    if (open) root.dataset.cookieBanner = 'open'
    else delete root.dataset.cookieBanner
    return () => {
      delete root.dataset.cookieBanner
    }
  }, [open])

  if (!open) return null

  const close = (value: 'accepted' | 'dismissed') => {
    saveConsent(value)
    setOpen(false)
  }

  return (
    <section className="cookie-banner" role="region" aria-label={t('Cookie notice')}>
      <button
        type="button"
        className="cookie-banner-close"
        aria-label={t('Close cookie notice')}
        onClick={() => close('dismissed')}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
        </svg>
      </button>
      <p className="eyebrow">{t('Cookies')}</p>
      <p className="cookie-banner-title">{t('Your privacy at Casa De Lipe')}</p>
      <p className="cookie-banner-text">
        {t(
          'We use only essential browser storage to run this website and remember this notice. We do not use advertising or tracking cookies.',
        )}
      </p>
      <div className="cookie-banner-actions">
        <button type="button" className="cookie-banner-accept" onClick={() => close('accepted')}>
          {t('Accept')}
        </button>
        <Link to="/privacy" className="cookie-banner-link" onClick={() => close('dismissed')}>
          {t('Privacy Policy')}
        </Link>
      </div>
    </section>
  )
}
