import { SectionHeading } from '../components/SectionHeading'
import { MapEmbed } from '../components/MapEmbed'
import PageHero from '../components/PageHero'
import { site } from '../data/site'
import { Link } from '../i18n/LocalLink'
import { useT } from '../i18n/useT'
import { HighlightGrid } from '../components/HighlightGrid'

export default function LocationPage() {
  const { t } = useT()
  return (
    <>
      <PageHero title={t('Location')} subtitle="Casa De Lipe Pool Villa" image={site.hero} fullHeight />
      <section className="section location-content-section">
        <div className="wrap split">
          <div>
            <p className="eyebrow">{t('Koh Lipe, Satun')}</p>
            <SectionHeading>{t('On the sunset side of the island')}</SectionHeading>
            <p className="lead">{t(site.address)}</p>
            <p className="lead">
              {t(
                'Perched on the west shore of Lipe Island — queen of the Andaman Sea, north of the Malay Peninsula — Casa De Lipe is known for its unique, warm and homely beachfront living and for offering an unparalleled escape. All villas sit on a lush hillside facing the private beach, surrounded by tranquillity.',
              )}
            </p>
            <p className="lead">
              {t(
                'Fly to Hat Yai or Trang, continue by resort limousine to Pakbara Pier, then take the ferry across Tarutao National Park to Koh Lipe.',
              )}
            </p>
            <p style={{ marginTop: 20 }}>
              <a className="text-link" href={site.maps} target="_blank" rel="noreferrer">
                {t('Open in Google Maps')}
              </a>
            </p>
          </div>
          <MapEmbed
            className="map-embed"
            title={t('Casa De Lipe map')}
            src="https://maps.google.com/maps?q=Casa%20De%20Lipe%20Koh%20Lipe&t=&z=14&ie=UTF8&iwloc=&output=embed"
          />
        </div>
        <div className="wrap" style={{ marginTop: 56 }}>
          <div className="offers-head">
            <p className="eyebrow">{t('At the Edge of Everything')}</p>
            <SectionHeading align="center">{t('Experience the best of Koh Lipe from the sunset shore.')}</SectionHeading>
          </div>
          <HighlightGrid />
        </div>
      </section>
      <section className="cta-dark">
        <SectionHeading>{t('Let us arrange your transfer')}</SectionHeading>
        <p>{t('Limousine, ferry, and villa arrival can be planned in one message.')}</p>
        <Link className="ghost" to="/contact">
          {t('Contact the team')}
        </Link>
      </section>
    </>
  )
}
