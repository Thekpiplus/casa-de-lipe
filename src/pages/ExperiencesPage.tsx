import { SectionHeading } from '../components/SectionHeading'
import PageHero from '../components/PageHero'
import { SiteImage } from '../components/SiteImage'
import { experiences } from '../data/site'
import { Link } from '../i18n/LocalLink'
import { useT } from '../i18n/useT'

export default function ExperiencesPage() {
  const { t } = useT()
  return (
    <>
      <PageHero
        title={t('Experiences')}
        subtitle="Casa De Lipe Pool Villa"
        image="/images/experiences-header.webp?v=1"
        imageClassName="focus-experiences-hero"
        fullHeight
      />
      <section className="section experiences-content-section">
        <div className="wrap">
          <p className="eyebrow">{t('A Curation of Senses')}</p>
          <SectionHeading>{t('Wellness and the Andaman')}</SectionHeading>
          <p className="lead">
            {t(
              'It is our absolute pleasure to introduce you to our resort wide range of carefully selected activities that allow you to immerse yourself into Lipe’s fascinating surrounding. Regardless of your interests, our selection of activities will ignite your ever-lasting memories.',
            )}
          </p>
          <p className="lead">
            {t(
              'Discovered the unspoiled Andaman Coast by boat. Enjoy snorkelling along the famous Koh Jabang, or enhance the panoramic view whist the sun sets on a Yacht. After an adventure dayout, indulge in rejuvenating spa treatment at your balcony or at our spa. Our Guest Experiences Team is on hand to assist you create your unforgettable stay.',
            )}
          </p>
        </div>

        <div className="experiences-list">
          {experiences.map((item, index) => {
            const reverse = index % 2 === 1
            return (
              <article
                className={`experience-row${reverse ? ' experience-row-reverse' : ''}`}
                key={item.slug}
              >
                <Link className="experience-row-media" to={`/experiences/${item.slug}`}>
                  <SiteImage src={item.image} altHint={t(item.name)} sizes="(max-width: 900px) 100vw, 60vw" />
                </Link>
                <div className="experience-row-copy">
                  <p className="eyebrow">{t(item.kicker)}</p>
                  <h3>
                    <Link to={`/experiences/${item.slug}`}>{t(item.name)}</Link>
                  </h3>
                  <p>{t(item.summary)}</p>
                  {item.details ? (
                    <ul className="experience-details">
                      {item.details.map((line) => (
                        <li key={line}>{t(line)}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </>
  )
}
