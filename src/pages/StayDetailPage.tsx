import { Navigate, useParams } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import PageHero from '../components/PageHero'
import { bookingUrl, villas } from '../data/site'

export default function StayDetailPage() {
  const { slug } = useParams()
  const villa = villas.find((v) => v.slug === slug)
  if (!villa) return <Navigate to="/stays" replace />

  return (
    <>
      <PageHero
        title={villa.name}
        image={villa.image}
        kicker="Villas"
        imageClassName={
          (
            {
              'oceanfront-pool-villa': 'focus-oceanfront',
              'deluxe-ocean-pool-villa': 'focus-deluxe',
              'superior-ocean-pool-villa': 'focus-superior',
              'deluxe-family-ocean-pool-villa': 'focus-deluxe-family',
              'superior-family-ocean-pool-villa': 'focus-superior-family',
            } as Record<string, string>
          )[villa.slug]
        }
      />
      <section className="section">
        <div className="wrap detail-grid">
          <div>
            <p className="eyebrow">
              {villa.size} • {villa.type}
            </p>
            <SectionHeading>{villa.name}</SectionHeading>
            <p className="lead">{villa.summary}</p>
            <p className="lead">{villa.description}</p>
            <div className="thumb-row">
              {villa.gallery.map((src) => (
                <img key={src} src={src} alt={villa.name} />
              ))}
            </div>
            <p style={{ marginTop: 28 }}>
              <a className="book-now" href={bookingUrl()} target="_blank" rel="noreferrer">
                Reserve this villa
              </a>
            </p>
          </div>
          <aside className="side-card">
            <h3>Room amenities</h3>
            <ul>
              {villa.amenities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h3 style={{ marginTop: 28 }}>Room features</h3>
            <ul>
              {villa.features.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  )
}
