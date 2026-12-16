import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import PageHero from '../components/PageHero'
import { SiteImage } from '../components/SiteImage'
import { experiences } from '../data/site'

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        title="Experiences"
        subtitle="Casa De Lipe Pool Villa"
        image="/images/experiences-header.webp?v=1"
        imageClassName="focus-experiences-hero"
        fullHeight
      />
      <section className="section experiences-content-section">
        <div className="wrap">
          <p className="eyebrow">A Curation of Senses</p>
          <SectionHeading>Wellness and the Andaman</SectionHeading>
          <p className="lead">
            It is our absolute pleasure to introduce you to our resort wide range of carefully
            selected activities that allow you to immerse yourself into Lipe’s fascinating
            surrounding. Regardless of your interests, our selection of activities will ignite your
            ever-lasting memories.
          </p>
          <p className="lead">
            Discovered the unspoiled Andaman Coast by boat. Enjoy snorkelling along the famous Koh
            Jabang, or enhance the panoramic view whist the sun sets on a Yacht. After an adventure
            dayout, indulge in rejuvenating spa treatment at your balcony or at our spa. Our Guest
            Experiences Team is on hand to assist you create your unforgettable stay.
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
                  <SiteImage src={item.image} altHint={item.name} />
                </Link>
                <div className="experience-row-copy">
                  <p className="eyebrow">{item.kicker}</p>
                  <h3>
                    <Link to={`/experiences/${item.slug}`}>{item.name}</Link>
                  </h3>
                  <p>{item.summary}</p>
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
