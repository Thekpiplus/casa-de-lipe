import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import PageHero from '../components/PageHero'
import { SiteImage } from '../components/SiteImage'
import { homeHighlights, site } from '../data/site'

export default function LocationPage() {
  return (
    <>
      <PageHero title="Location" subtitle="Casa De Lipe Pool Villa" image={site.hero} fullHeight />
      <section className="section location-content-section">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Koh Lipe, Satun</p>
            <SectionHeading>On the sunset side of the island</SectionHeading>
            <p className="lead">{site.address}</p>
            <p className="lead">
              Perched on the west shore of Lipe Island — queen of the Andaman Sea, north of the Malay
              Peninsula — Casa De Lipe is known for a unique, warm, homey beachfront living and an
              unparalleled escape. All villas sit on a lush hillside fronting the private beach,
              where tranquillity is abundant.
            </p>
            <p className="lead">
              Fly to Hat Yai or Trang, continue by resort limousine to Pakbara Pier, then take the
              ferry across Tarutao National Park to Koh Lipe.
            </p>
            <p style={{ marginTop: 20 }}>
              <a className="text-link" href={site.maps} target="_blank" rel="noreferrer">
                Open in Google Maps
              </a>
            </p>
          </div>
          <iframe
            className="map-embed"
            title="Casa De Lipe map"
            src="https://maps.google.com/maps?q=Casa%20De%20Lipe%20Koh%20Lipe&t=&z=14&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
          />
        </div>
        <div className="wrap" style={{ marginTop: 56 }}>
          <div className="offers-head">
            <p className="eyebrow">At the Edge of Everything</p>
            <SectionHeading align="center">
              Experience the best of Koh Lipe from the sunset shore.
            </SectionHeading>
          </div>
          <div className="highlight-grid">
            {homeHighlights.map((item) => (
              <Link className="highlight-card" to={item.to} key={item.title}>
                <div className="highlight-card-media">
                  <SiteImage
                    src={item.image}
                    altHint={item.title}
                    className={'focus' in item ? item.focus : undefined}
                  />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="cta-dark">
        <SectionHeading>Let us arrange your transfer</SectionHeading>
        <p>Limousine, ferry, and villa arrival can be planned in one message.</p>
        <Link className="ghost" to="/contact">
          Contact the team
        </Link>
      </section>
    </>
  )
}
