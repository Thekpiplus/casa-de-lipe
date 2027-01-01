import { SectionHeading } from '../components/SectionHeading'
import PageHero from '../components/PageHero'
import { SiteImage } from '../components/SiteImage'
import { site } from '../data/site'
import { Link } from '../i18n/LocalLink'
import { useT } from '../i18n/useT'

export default function SalesPage() {
  const { t } = useT()
  return (
    <>
      <PageHero
        title={t('Villas For Sale')}
        subtitle="Casa De Lipe Pool Villa"
        image={site.hero}
        images={site.heroSlides}
        fullHeight
      />
      <section className="section sales-content-section">
        <div className="wrap split">
          <div>
            <p className="eyebrow">{t('Andaman Paradise Getaway')}</p>
            <SectionHeading>{t('Villas For Sale')}</SectionHeading>
            <p className="lead">
              {t(
                'Perched on the sunset side of Lipe Island, the queen of the Andaman Sea north of the Malay Peninsula, Casa De Lipe is known for its unique, warm and homely beachfront living and for offering an unparalleled escape.',
              )}
            </p>
            <p className="lead">
              {t(
                'This ten-villa property sits on the west side of Lipe Island, where picturesque sunsets keep you dreaming. All the villas are set in lush surroundings facing the private beach, where tranquillity abounds.',
              )}
            </p>
            <p className="lead">
              {t('For current availability and private viewings, please write to {email} or call {phone}.', {
                email: site.email,
                phone: site.phone,
              })}
            </p>
            <p
              style={{
                marginTop: 28,
                display: 'flex',
                flexWrap: 'wrap',
                gap: 12,
                alignItems: 'center',
              }}
            >
              <a
                className="villa-detail-btn"
                href="/CasaDeLipe-Residences-Brochure.pdf"
                target="_blank"
                rel="noreferrer"
                style={{ marginTop: 0 }}
              >
                {t('Download the residences brochure')}
              </a>
              <Link className="book-now" to="/contact?intent=sale">
                {t('Enquire to purchase')}
              </Link>
            </p>
          </div>
          <SiteImage src={site.hero} altHint={t('Casa De Lipe villas for sale')} sizes="(max-width: 640px) 90vw, (max-width: 900px) 92vw, 45vw" />
        </div>
      </section>
    </>
  )
}
