import { useParams } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import PageHero from '../components/PageHero'
import { experiences } from '../data/catalog'
import { Link } from '../i18n/LocalLink'
import { useT } from '../i18n/useT'
import NotFoundPage from './NotFoundPage'

export default function ExperienceDetailPage() {
  const { slug } = useParams()
  const { t } = useT()
  const item = experiences.find((e) => e.slug === slug)
  if (!item) return <NotFoundPage />

  return (
    <>
      <PageHero title={t(item.name)} image={item.image} kicker={t(item.kicker)} />
      <section className="section">
        <div className="wrap detail-grid">
          <div>
            <SectionHeading>{t(item.name)}</SectionHeading>
            <p className="lead">{t(item.summary)}</p>
            {item.description && item.description !== item.summary ? (
              <p className="lead">{t(item.description)}</p>
            ) : null}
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
              <Link className="book-now" to={`/contact?intent=experience&experience=${item.slug}`}>
                {t('Enquire')}
              </Link>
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
                  {t(
                    'Please reserve at least one day in advance. Sea trips depend on tides and weather. Our hosts can arrange the details during your stay.',
                  )}
                </p>
              </>
            )}
          </aside>
        </div>
      </section>
    </>
  )
}
