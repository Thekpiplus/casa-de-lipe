import { useEffect, useState } from 'react'
import { analyticsAvailable, readConsent, saveConsent, type Consent } from '../analytics'
import { Link } from '../i18n/LocalLink'
import { useT } from '../i18n/useT'

export const OPEN_COOKIE_SETTINGS_EVENT = 'casa-open-cookie-settings'

export function CookieBanner() {
  const { t } = useT()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!readConsent()) setOpen(true)
    const reopen = () => setOpen(true)
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen)
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen)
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

  const close = (value: Consent) => {
    saveConsent(value)
    setOpen(false)
  }

  return (
    <section className="cookie-banner" role="region" aria-label={t('Cookie notice')}>
      <button
        type="button"
        className="cookie-banner-close"
        aria-label={t('Close cookie notice')}
        onClick={() => close('declined')}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
        </svg>
      </button>
      <p className="eyebrow">{t('Cookies')}</p>
      <p className="cookie-banner-title">{t('Your privacy at Casa De Lipe')}</p>
      <p className="cookie-banner-text">
        {analyticsAvailable
          ? t(
              'We use essential browser storage to run this website. With your permission we also use Google Analytics cookies to understand which pages guests find useful. We never use advertising cookies.',
            )
          : t(
              'We use only essential browser storage to run this website and remember this notice. We do not use advertising or tracking cookies.',
            )}
      </p>
      <div className="cookie-banner-actions">
        <button type="button" className="cookie-banner-accept" onClick={() => close('accepted')}>
          {analyticsAvailable ? t('Accept analytics') : t('Accept')}
        </button>
        {analyticsAvailable ? (
          <button type="button" className="cookie-banner-link" onClick={() => close('declined')}>
            {t('Essential only')}
          </button>
        ) : null}
        <Link to="/privacy" className="cookie-banner-link" onClick={analyticsAvailable ? undefined : () => close('declined')}>
          {t('Privacy Policy')}
        </Link>
      </div>
    </section>
  )
}
