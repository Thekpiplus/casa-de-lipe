import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import PageHero from '../components/PageHero'
import { weddings } from '../data/site'

export default function EventsPage() {
  return (
    <>
      <PageHero
        title="Special Events"
        subtitle="Casa De Lipe Pool Villa"
        image="/images/events-header.webp?v=1"
        imageClassName="focus-events-hero"
        fullHeight
      />
      <section className="section events-content-section">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Special Events</p>
            <SectionHeading className="events-heading">
              Tailored Events And Ceremony
            </SectionHeading>
            <p className="lead">
              Celebrate your union at paradise on the white sand shore emphasize the ideal wedding
              scene. Enhance the day to remember with unforgettable indulge dining experience
              tailored by our team of experienced chefs as our event team takes care of every last
              detail to ensure perfection.
            </p>
          </div>
          <img
            className="events-content-image"
            src="/images/events-content.webp?v=1"
            alt="Private dinner table overlooking the sea"
          />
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
                  <img src={item.image} alt={item.name} />
                </Link>
                <div className="experience-row-copy">
                  <p className="eyebrow">Weddings</p>
                  <h3>
                    <Link to={`/events/${item.slug}`}>{item.name}</Link>
                  </h3>
                  <p>{item.summary}</p>
                  <p style={{ marginTop: 20 }}>
                    <Link className="villa-detail-btn" to={`/events/${item.slug}`}>
                      More Detail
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
