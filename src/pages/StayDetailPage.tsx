import { useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { AmenityIcon } from '../components/AmenityIcon'
import { SectionHeading } from '../components/SectionHeading'
import PageHero from '../components/PageHero'
import { SiteImage } from '../components/SiteImage'
import { bookingUrl, villas } from '../data/site'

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

export default function StayDetailPage() {
  const { slug } = useParams()
  const [active, setActive] = useState<string | null>(null)
  const redirected = slug ? slugRedirects[slug] : undefined
  const villa = redirected ? undefined : villas.find((v) => v.slug === slug)

  if (redirected) return <Navigate to={`/villas/${redirected}`} replace />
  if (!villa) return <Navigate to="/villas" replace />

  const photos = villa.photos?.length ? villa.photos : villa.gallery
  const showPhotoGrid = Boolean(photos?.length)

  return (
    <>
      <PageHero
        title={villa.name}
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
              {villa.size} • {villa.type}
            </p>
            <SectionHeading>{villa.name}</SectionHeading>
            <p className="lead">{villa.summary}</p>
            {villa.description ? <p className="lead">{villa.description}</p> : null}
            {showPhotoGrid ? (
              <div className="dining-photo-wrap villa-detail-photos">
                <div className="dining-photo-grid">
                  {photos!.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      className="dining-photo-item"
                      onClick={() => setActive(src)}
                      aria-label={`Open photo ${i + 1}`}
                    >
                      <SiteImage src={src} altHint={`${villa.name} ${i + 1}`} />
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
            <p style={{ marginTop: 28 }}>
              <a className="book-now" href={bookingUrl()} target="_blank" rel="noreferrer">
                Reserve this villa
              </a>
            </p>
          </div>
          <aside className="side-card">
            <h3>Room amenities</h3>
            <ul className="amenity-list">
              {villa.amenities.map((item) => (
                <li key={item}>
                  <span className="amenity-list-icon">
                    <AmenityIcon label={item} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <h3 style={{ marginTop: 28 }}>Room features</h3>
            <ul className="amenity-list">
              {villa.features.map((item) => (
                <li key={item}>
                  <span className="amenity-list-icon">
                    <AmenityIcon label={item} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {active ? (
        <div className="lightbox" onClick={() => setActive(null)} role="presentation">
          <button type="button" aria-label="Close" onClick={() => setActive(null)}>
            ×
          </button>
          <SiteImage src={active} />
        </div>
      ) : null}
    </>
  )
}
