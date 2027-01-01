import { useParams } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import PageHero from '../components/PageHero'
import { weddings } from '../data/catalog'
import { Link } from '../i18n/LocalLink'
import { useT } from '../i18n/useT'
import NotFoundPage from './NotFoundPage'

export default function WeddingDetailPage() {
  const { slug } = useParams()
  const { t } = useT()
  const item = weddings.find((w) => w.slug === slug)
  if (!item) return <NotFoundPage />

  return (
    <>
      <PageHero title={t(item.name)} image={item.image} kicker={t('Weddings')} />
      <section className="section">
        <div className="wrap detail-grid">
          <div>
            <p className="lead">{t(item.capacity)}</p>
            <SectionHeading>{t(item.name)}</SectionHeading>
            <p className="lead">{t(item.summary)}</p>
            <p className="lead">{t(item.description)}</p>
            <p style={{ marginTop: 28 }}>
              <Link className="book-now" to={`/contact?intent=wedding&wedding=${item.slug}`}>
                {t('Plan your wedding')}
              </Link>
            </p>
          </div>
          <aside className="side-card">
            <h3>{t('Package highlights')}</h3>
            <ul>
              {item.highlights.map((line) => (
                <li key={line}>{t(line)}</li>
              ))}
            </ul>
            <h3 style={{ marginTop: 28 }}>{t('Ceremony inclusions')}</h3>
            <ul>
              {item.ceremony.map((line) => (
                <li key={line}>{t(line)}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  )
}
