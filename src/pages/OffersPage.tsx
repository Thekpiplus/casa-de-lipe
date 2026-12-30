import { SectionHeading } from '../components/SectionHeading'
import PageHero from '../components/PageHero'
import { SiteImage } from '../components/SiteImage'
import { Link } from '../i18n/LocalLink'
import { useT } from '../i18n/useT'

export default function OffersPage() {
  const { t } = useT()
  return (
    <>
      <PageHero
        title={t('Special Offers')}
        subtitle="Casa De Lipe Pool Villa"
        image="/images/offers-header.webp?v=1"
        imageClassName="focus-offers-hero"
        fullHeight
      />
      <section className="section offers-content-section">
        <div className="wrap split">
          <div>
            <p className="eyebrow">{t('Promotion')}</p>
            <SectionHeading>{t('Book direct for seasonal offers')}</SectionHeading>
            <p className="lead">
              {t(
                'Website-only packages are released throughout the year, from long-stay villa rates to romantic dinners on the Oceanfront Deck. Contact our hosts for the latest availability and to tailor your stay around island tours, spa treatments and sunset catamaran cruises.',
              )}
            </p>
            <p className="lead">
              {t(
                'Current published promotions will appear here as they open. Until then, write to us with your dates and we will hold the best available villa.',
              )}
            </p>
            <p style={{ marginTop: 28 }}>
              <Link className="book-now" to="/contact?intent=offer">
                {t('Request an offer')}
              </Link>
            </p>
          </div>
          <SiteImage className="offers-content-image" src="/images/offers-content.webp?v=1" />
        </div>
      </section>
    </>
  )
}
