import { useEffect, useState } from 'react'
import PageHero from '../components/PageHero'
import { WaveLine } from '../components/WaveLine'
import { site } from '../data/site'
import { Link, useLocalizedNavigate } from '../i18n/LocalLink'
import { useT } from '../i18n/useT'

const REDIRECT_SECONDS = 10

export default function NotFoundPage() {
  const { t, tn } = useT()
  const navigate = useLocalizedNavigate()
  const [seconds, setSeconds] = useState(REDIRECT_SECONDS)
  const [cancelled, setCancelled] = useState(false)

  useEffect(() => {
    if (cancelled) return
    if (seconds <= 0) {
      navigate('/', { replace: true })
      return
    }
    const id = window.setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => window.clearTimeout(id)
  }, [seconds, cancelled, navigate])

  return (
    <>
      <PageHero title={t('Page Not Found')} subtitle="Casa De Lipe Pool Villa" image={site.hero} />
      <section className="section">
        <div className="wrap legal-content not-found">
          <p className="not-found-code" aria-hidden="true">
            404
          </p>
          <WaveLine />
          <p className="lead">
            {tn(
              'The page you are looking for does not exist or has moved. Start again from the {home}, browse our {villas}, or {contact}.',
              {
                home: <Link to="/">{t('homepage')}</Link>,
                villas: <Link to="/villas">{t('villas')}</Link>,
                contact: <Link to="/contact">{t('contact us')}</Link>,
              },
            )}
          </p>
          <p className="not-found-countdown" role="status" aria-live="polite">
            {cancelled
              ? t('Automatic redirect cancelled.')
              : tn('Taking you to the homepage in {seconds} seconds.', { seconds: <strong>{seconds}</strong> })}
          </p>
          {cancelled ? null : (
            <div className="not-found-progress" aria-hidden="true">
              <span style={{ animationDuration: `${REDIRECT_SECONDS}s` }} />
            </div>
          )}
          <div className="not-found-actions">
            <Link to="/" replace className="not-found-home">
              {t('Go to homepage')}
            </Link>
            {cancelled ? null : (
              <button type="button" className="not-found-stay" onClick={() => setCancelled(true)}>
                {t('Stay on this page')}
              </button>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
