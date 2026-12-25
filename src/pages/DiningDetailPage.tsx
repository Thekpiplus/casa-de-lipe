import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import PageHero from '../components/PageHero'
import { SiteImage } from '../components/SiteImage'
import { diningVenues } from '../data/site'
import { useT } from '../i18n/useT'
import NotFoundPage from './NotFoundPage'

export default function DiningDetailPage() {
  const { slug } = useParams()
  const { t } = useT()
  const item = diningVenues.find((d) => d.slug === slug)
  const [active, setActive] = useState<string | null>(null)

  if (!item) return <NotFoundPage />

  const photos = item.photos?.length ? item.photos : item.gallery
  const showPhotoGrid = Boolean(photos?.length)

  return (
    <>
      <PageHero
        title={item.name}
        subtitle="Casa De Lipe Pool Villa"
        image={item.image}
        images={item.gallery}
        imageClassName="focus-dining-hero"
        fullHeight
      />
      <section className="section dining-page-section">
        <div className="wrap detail-grid">
          <div>
            <SectionHeading waveLabel={t(item.kicker)}>{item.name}</SectionHeading>
            <p className="lead">{t(item.summary)}</p>
            <p className="lead">{t(item.description)}</p>
            {item.sections?.map((section) => (
              <div className="dining-copy-block" key={section.title}>
                <h3>{t(section.title)}</h3>
                <p className="lead">{t(section.body)}</p>
              </div>
            ))}
            {item.details ? (
              <ul className="lead" style={{ paddingLeft: 18 }}>
                {item.details.map((line) => (
                  <li key={line} style={{ marginBottom: 8 }}>
                    {t(line)}
                  </li>
                ))}
              </ul>
            ) : null}
            <p style={{ marginTop: 28 }}>
              <a
                className="book-now"
                href="/CasaDeLipe-Lunch-Dinner-Menu.pdf"
                target="_blank"
                rel="noreferrer"
              >
                <svg
                  className="book-now-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <path d="M8 4h9a2 2 0 0 1 2 2v14l-3-2-3 2-3-2-3 2V6a2 2 0 0 1 2-2z" />
                  <path d="M11 9h5M11 13h5M11 17h3" />
                </svg>
                {t('View Menu')}
              </a>
            </p>
          </div>
          <aside className="side-card">
            {item.hours ? (
              <>
                <h3>{t('Opening Hours')}</h3>
                <div className="hours">
                  {item.hours.map((h) => (
                    <div key={h.label}>
                      <span>{t(h.label)}</span>
                      <strong>{t(h.time)}</strong>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                <h3>{t('Good to know')}</h3>
                <p className="lead" style={{ marginTop: 0 }}>
                  {t('Our hosts can reserve a table or arrange drinks to your lounger during your stay.')}
                </p>
              </>
            )}
          </aside>
        </div>

        {showPhotoGrid ? (
          <div className="wrap dining-photo-wrap">
            <div className="dining-photo-grid">
              {photos!.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  className="dining-photo-item"
                  onClick={() => setActive(src)}
                  aria-label={t('Open photo {n}', { n: i + 1 })}
                >
                  <SiteImage src={src} altHint={`${item.name} ${i + 1}`} sizes="(max-width: 640px) 34vw, 15vw" />
                </button>
              ))}
            </div>
          </div>
        ) : null}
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
