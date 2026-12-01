import { SectionHeading } from '../components/SectionHeading'
import PageHero from '../components/PageHero'

export default function EventsPage() {
  return (
    <>
      <PageHero
        title="Special Events"
        subtitle="Casa De Lipe Pool Villa"
        image="/images/events-header.jpg?v=1"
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
            src="/images/events-content.jpg?v=1"
            alt="Private dinner table overlooking the sea"
          />
        </div>
      </section>
    </>
  )
}
