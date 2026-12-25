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
                'Perched on the sunset side of Lipe Island- queen of the Andaman Sea, north of the Malay Peninsula. Casa de Lipe is known for offering a unique, warmth and homey beachfront living and unparallel experience escape.',
              )}
            </p>
            <p className="lead">
              {t(
                'Only 10 villa property situates on the west side of Lipe island where the picturesque sunset keeps you dreaming. All the villas are set on the lush landscape fronting the private beachwhere the tranquillity is abundantly identified.',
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
                {t('More Information')}
              </a>
              <Link className="book-now" to="/contact?intent=sale">
                {t('Enquire to purchase')}
              </Link>
            </p>
          </div>
          <SiteImage src={site.hero} altHint={t('Casa De Lipe villas for sale')} />
        </div>
      </section>
    </>
  )
}
