import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { AmenityIcon } from '../components/AmenityIcon'
import { SectionHeading } from '../components/SectionHeading'
import PageHero from '../components/PageHero'
import { SiteImage } from '../components/SiteImage'
import { bookingUrl, villas } from '../data/site'
import { Navigate } from '../i18n/LocalLink'
import { useT } from '../i18n/useT'
import NotFoundPage from './NotFoundPage'

const focusBySlug: Record<string, string> = {
  'honeymoon-oceanfront-villa-with-private-pool': 'focus-oceanfront',
  'honeymoon-ocean-view-villa-with-private-pool': 'focus-deluxe',
  'deluxe-ocean-view-villa-with-private-pool': 'focus-superior',
  'family-ocean-view-villa-with-private-pool': 'focus-superior-family',
}

const slugRedirects: Record<string, string> = {
  'oceanfront-pool-villa': 'honeymoon-oceanfront-villa-with-private-pool',
  'deluxe-ocean-pool-villa': 'honeymoon-ocean-view-villa-with-private-pool',
  'superior-ocean-pool-villa': 'deluxe-ocean-view-villa-with-private-pool',
  'superior-family-ocean-pool-villa': 'family-ocean-view-villa-with-private-pool',
  'deluxe-family-ocean-pool-villa': 'family-ocean-view-villa-with-private-pool',
}

const bookingLang = { en: 'en', th: 'th', zh: 'zh_CN' } as const

export default function StayDetailPage() {
  const { slug } = useParams()
  const { t, lang } = useT()
  const [active, setActive] = useState<string | null>(null)
  const redirected = slug ? slugRedirects[slug] : undefined
  const villa = redirected ? undefined : villas.find((v) => v.slug === slug)

  if (redirected) return <Navigate to={`/villas/${redirected}`} replace />
  if (!villa) return <NotFoundPage />

  const name = t(villa.name)
  const photos = villa.photos?.length ? villa.photos : villa.gallery
  const showPhotoGrid = Boolean(photos?.length)

  return (
    <>
      <PageHero
        title={name}
        subtitle="Casa De Lipe Pool Villa"
        image={villa.image}
        images={villa.gallery}
        imageClassName={focusBySlug[villa.slug]}
        fullHeight
      />
      <section className="section villas-content-section">
        <div className="wrap detail-grid">
          <div>
            <p className="eyebrow">
              {t(villa.size)} • {t(villa.type)}
            </p>
            <SectionHeading>{name}</SectionHeading>
            <p className="lead">{t(villa.summary)}</p>
            {villa.description ? <p className="lead">{t(villa.description)}</p> : null}
            {showPhotoGrid ? (
              <div className="dining-photo-wrap villa-detail-photos">
                <div className="dining-photo-grid">
                  {photos!.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      className="dining-photo-item"
                      onClick={() => setActive(src)}
                      aria-label={t('Open photo {n}', { n: i + 1 })}
                    >
                      <SiteImage src={src} altHint={`${name} ${i + 1}`} sizes="(max-width: 640px) 34vw, 15vw" />
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
            <p style={{ marginTop: 28 }}>
              <a className="book-now" href={bookingUrl({ language: bookingLang[lang] })} target="_blank" rel="noreferrer">
                {t('Reserve this villa')}
              </a>
            </p>
          </div>
          <aside className="side-card">
            <h3>{t('Room amenities')}</h3>
            <ul className="amenity-list">
              {villa.amenities.map((item) => (
                <li key={item}>
                  <span className="amenity-list-icon">
                    <AmenityIcon label={item} />
                  </span>
                  <span>{t(item)}</span>
                </li>
              ))}
            </ul>
            <h3 style={{ marginTop: 28 }}>{t('Room features')}</h3>
            <ul className="amenity-list">
              {villa.features.map((item) => (
                <li key={item}>
                  <span className="amenity-list-icon">
                    <AmenityIcon label={item} />
                  </span>
                  <span>{t(item)}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {active ? (
        <div className="lightbox" onClick={() => setActive(null)} role="presentation">
          <button type="button" aria-label={t('Close')} onClick={() => setActive(null)}>
            ×
          </button>
          <SiteImage src={active} />
        </div>
      ) : null}
    </>
  )
}
