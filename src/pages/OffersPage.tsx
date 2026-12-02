import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import PageHero from '../components/PageHero'

export default function OffersPage() {
  return (
    <>
      <PageHero
        title="Special Offers"
        subtitle="Casa De Lipe Pool Villa"
        image="/images/offers-header.webp?v=1"
        imageClassName="focus-offers-hero"
        fullHeight
      />
      <section className="section offers-content-section">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Promotion</p>
            <SectionHeading>Book direct for seasonal offers</SectionHeading>
            <p className="lead">
              Website-only packages are released throughout the year from long-stay villa rates to
              romantic dinners on the Oceanfront Deck. Contact our hosts for the latest availability
              and to tailor a stay around island tours, spa hours, and sunset catamarans.
            </p>
            <p className="lead">
              Current published promotions will appear here as they open. Until then, write to us with
              your dates and we will hold the best available villa.
            </p>
            <p style={{ marginTop: 28 }}>
              <Link className="book-now" to="/contact?intent=offer">
                Request an offer
              </Link>
            </p>
          </div>
          <img
            className="offers-content-image"
            src="/images/offers-content.webp?v=1"
            alt="Casa De Lipe pool deck and ocean view"
          />
        </div>
      </section>
    </>
  )
}
