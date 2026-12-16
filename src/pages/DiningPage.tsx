import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import PageHero from '../components/PageHero'
import { SiteImage } from '../components/SiteImage'
import { diningVenues } from '../data/site'

export default function DiningPage() {
  return (
    <>
      <PageHero
        title="Dining"
        subtitle="Casa De Lipe Pool Villa"
        image="/images/the-deck-2.webp?v=3"
        imageClassName="focus-dining-hero"
        fullHeight
      />
      <section className="section dining-page-section">
        <div className="wrap">
          <p className="eyebrow">Taste of the Andaman</p>
          <SectionHeading>Poolside dining and sunset drinks</SectionHeading>
          <p className="lead dining-page-lead">
            From all-day dining at The Deck to cocktails at The Red Bar, every meal at Casa De Lipe
            looks out to the west shore of Koh Lipe.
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
                  <SiteImage src={item.image} altHint={item.name} />
                </Link>
                <div className="experience-row-copy">
                  <SectionHeading as="h3" waveLabel={item.kicker} className="dining-venue-heading">
                    <Link to={`/dining/${item.slug}`}>{item.name}</Link>
                  </SectionHeading>
                  <p>{item.summary}</p>
                  {item.description ? <p>{item.description}</p> : null}
                  {item.hours ? (
                    <ul className="experience-details">
                      <li>
                        <strong>Opening Hours</strong>
                      </li>
                      {item.hours.map((h) => (
                        <li key={h.label}>
                          {h.label} | {h.time}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {item.sections?.map((section) => (
                    <div className="dining-copy-block" key={section.title}>
                      <h4>{section.title}</h4>
                      <p>{section.body}</p>
                    </div>
                  ))}
                  {item.details ? (
                    <ul className="experience-details">
                      {item.details.map((line) => (
                        <li key={line}>{line}</li>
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
