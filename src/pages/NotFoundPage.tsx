import PageHero from '../components/PageHero'
import { site } from '../data/site'
import { Link } from '../i18n/LocalLink'
import { useT } from '../i18n/useT'

export default function NotFoundPage() {
  const { t, tn } = useT()
  return (
    <>
      <PageHero title={t('Page Not Found')} subtitle="Casa De Lipe Pool Villa" image={site.hero} />
      <section className="section">
        <div className="wrap legal-content">
          <p className="lead">
            {tn(
              'The page you are looking for does not exist or has moved. Start again from the {home}, browse our {villas}, or {contact}.',
              {
                home: <Link to="/">{t('homepage')}</Link>,
                villas: <Link to="/villas">{t('villas')}</Link>,
                contact: <Link to="/contact">{t('contact us')}</Link>,
              },
            )}
          </p>
        </div>
      </section>
    </>
  )
}
