import { SectionHeading } from '../components/SectionHeading'
import PageHero from '../components/PageHero'
import { SiteImage } from '../components/SiteImage'
import { diningVenues } from '../data/catalog'
import { Link } from '../i18n/LocalLink'
import { useT } from '../i18n/useT'

export default function DiningPage() {
  const { t } = useT()
  return (
    <>
      <PageHero
        title={t('Dining')}
        subtitle="Casa De Lipe Pool Villa"
        image="/images/the-deck-2.webp?v=3"
        imageClassName="focus-dining-hero"
        fullHeight
      />
      <section className="section dining-page-section">
        <div className="wrap">
          <p className="eyebrow">{t('Taste of the Andaman')}</p>
          <SectionHeading>{t('Poolside dining and sunset drinks')}</SectionHeading>
          <p className="lead dining-page-lead">
            {t(
              'From all-day dining at The Deck to cocktails at The Red Bar, every meal at Casa De Lipe looks out to the west shore of Koh Lipe.',
            )}
          </p>
        </div>

        <div className="experiences-list">
          {diningVenues.map((item, index) => {
            const reverse = index % 2 === 1
            return (
              <article
                className={`experience-row${reverse ? ' experience-row-reverse' : ''}`}
                key={item.slug}
              >
                <Link className="experience-row-media" to={`/dining/${item.slug}`}>
                  <SiteImage src={item.image} altHint={item.name} sizes="(max-width: 640px) 90vw, (max-width: 900px) 92vw, 60vw" />
                </Link>
                <div className="experience-row-copy">
                  <SectionHeading as="h3" waveLabel={t(item.kicker)} className="dining-venue-heading">
                    <Link to={`/dining/${item.slug}`}>{item.name}</Link>
                  </SectionHeading>
                  <p>{t(item.summary)}</p>
                  {item.description ? <p>{t(item.description)}</p> : null}
                  {item.hours ? (
                    <ul className="experience-details">
                      <li>
                        <strong>{t('Opening Hours')}</strong>
                      </li>
                      {item.hours.map((h) => (
                        <li key={h.label}>
                          {t(h.label)} | {t(h.time)}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {item.sections?.map((section) => (
                    <div className="dining-copy-block" key={section.title}>
                      <h4>{t(section.title)}</h4>
                      <p>{t(section.body)}</p>
                    </div>
                  ))}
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
