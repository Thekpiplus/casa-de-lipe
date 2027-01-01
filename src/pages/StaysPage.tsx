import { SectionHeading } from '../components/SectionHeading'
import PageHero from '../components/PageHero'
import { SiteImage } from '../components/SiteImage'
import { villas } from '../data/catalog'
import { site } from '../data/site'
import { Link } from '../i18n/LocalLink'
import { useT } from '../i18n/useT'

export default function StaysPage() {
  const { t } = useT()
  return (
    <>
      <PageHero
        title={t('Ocean Pool Villas')}
        subtitle="Casa De Lipe Pool Villa"
        image={site.villasHeaderSlides[0]}
        images={site.villasHeaderSlides}
        slideTitles={[
          'Deluxe Ocean View Villa With Private Pool',
          'Honeymoon Oceanfront Villa With Private Pool',
          'Honeymoon Ocean View Villa With Private Pool',
          'Family Ocean View Villa With Private Pool',
        ].map((name) => t(name))}
        fullHeight
      />
      <section className="section villas-content-section">
        <div className="wrap">
          <p className="eyebrow">{t('Accommodation')}</p>
          <SectionHeading>{t('Private Pool Villas for Couples & Families')}</SectionHeading>
          <p className="lead">
            {t(
              'Soak up the picturesque view of Adang Island from a stylish, modern pool villa. After a day of exploring local sights, unwind in comfort at the most beautiful sunset spot on Koh Lipe. With only ten villas, Casa De Lipe offers a truly exclusive stay.',
            )}
          </p>
        </div>

        <div className="experiences-list">
          {villas.map((villa, index) => {
            const reverse = index % 2 === 1
            return (
              <article
                className={`experience-row${reverse ? ' experience-row-reverse' : ''}`}
                key={villa.slug}
              >
                <Link className="experience-row-media" to={`/villas/${villa.slug}`}>
                  <SiteImage src={villa.image} altHint={t(villa.name)} sizes="(max-width: 640px) 90vw, (max-width: 900px) 92vw, 60vw" />
                </Link>
                <div className="experience-row-copy">
                  <p className="eyebrow">{t(villa.type)}</p>
                  <h3>
                    <Link to={`/villas/${villa.slug}`}>{t(villa.name)}</Link>
                  </h3>
                  <p>{t(villa.summary)}</p>
                  <ul className="villa-meta">
                    <li>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                        <path d="M4 9V4h5" />
                        <path d="M20 9V4h-5" />
                        <path d="M4 15v5h5" />
                        <path d="M20 15v5h-5" />
                        <path d="M8 8h8v8H8z" />
                      </svg>
                      <span>{t(villa.size)}</span>
                    </li>
                    <li>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                        <circle cx="9" cy="8" r="2.4" />
                        <circle cx="16" cy="9" r="2" />
                        <path d="M3.5 18.5c.6-3 2.6-4.6 5.5-4.6s4.9 1.6 5.5 4.6" />
                        <path d="M13.2 14.4c1.1-.7 2.4-1 3.8-1 2.3 0 3.9 1.2 4.5 3.6" />
                      </svg>
                      <span>{t(villa.guests)}</span>
                    </li>
                    <li>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                        <path d="M3 18v-5.5A2.5 2.5 0 0 1 5.5 10H20v8" />
                        <path d="M3 14h17" />
                        <path d="M6 10V8.5A1.5 1.5 0 0 1 7.5 7h4A1.5 1.5 0 0 1 13 8.5V10" />
                      </svg>
                      <span>{t(villa.bed)}</span>
                    </li>
                  </ul>
                  <Link className="villa-detail-btn" to={`/villas/${villa.slug}`}>
                    {t('More Details')}
                    <svg
                      className="book-now-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </>
  )
}
