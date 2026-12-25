import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { site } from '../data/site'

export default function NotFoundPage() {
  return (
    <>
      <PageHero title="Page Not Found" subtitle="Casa De Lipe Pool Villa" image={site.hero} />
      <section className="section">
        <div className="wrap legal-content">
          <p className="lead">
            The page you are looking for does not exist or has moved. Start again from the{' '}
            <Link to="/">homepage</Link>, browse our <Link to="/villas">villas</Link>, or{' '}
            <Link to="/contact">contact us</Link>.
          </p>
        </div>
      </section>
    </>
  )
}
