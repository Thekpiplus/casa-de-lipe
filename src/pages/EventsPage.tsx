import { SectionHeading } from '../components/SectionHeading'
import PageHero from '../components/PageHero'
import { SiteImage } from '../components/SiteImage'
import { weddings } from '../data/site'
import { Link } from '../i18n/LocalLink'
import { useT } from '../i18n/useT'

export default function EventsPage() {
  const { t } = useT()
  return (
    <>
      <PageHero
        title={t('Special Events')}
        subtitle="Casa De Lipe Pool Villa"
        image="/images/events-header.webp?v=1"
        imageClassName="focus-events-hero"
        fullHeight
      />
      <section className="section events-content-section">
        <div className="wrap split">
          <div>
            <p className="eyebrow">{t('Special Events')}</p>
            <SectionHeading className="events-heading">{t('Tailored Events And Ceremony')}</SectionHeading>
            <p className="lead">
              {t(
                'Celebrate your union at paradise on the white sand shore emphasize the ideal wedding scene. Enhance the day to remember with unforgettable indulge dining experience tailored by our team of experienced chefs as our event team takes care of every last detail to ensure perfection.',
              )}
            </p>
          </div>
          <SiteImage className="events-content-image" src="/images/events-content.webp?v=1" />
        </div>

        <div className="experiences-list" style={{ marginTop: 56 }}>
          {weddings.map((item, index) => {
            const reverse = index % 2 === 1
            return (
              <article
                className={`experience-row${reverse ? ' experience-row-reverse' : ''}`}
                key={item.slug}
              >
                <Link className="experience-row-media" to={`/events/${item.slug}`}>
                  <SiteImage src={item.image} altHint={t(item.name)} sizes="(max-width: 900px) 100vw, 60vw" />
                </Link>
                <div className="experience-row-copy">
                  <p className="eyebrow">{t('Weddings')}</p>
                  <h3>
                    <Link to={`/events/${item.slug}`}>{t(item.name)}</Link>
                  </h3>
                  <p>{t(item.summary)}</p>
                  <p style={{ marginTop: 20 }}>
                    <Link className="villa-detail-btn" to={`/events/${item.slug}`}>
                      {t('More Detail')}
                    </Link>
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </>
  )
}
