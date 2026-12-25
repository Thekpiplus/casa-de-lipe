import { SectionHeading } from '../components/SectionHeading'
import PageHero from '../components/PageHero'
import { SiteImage } from '../components/SiteImage'
import { site } from '../data/site'
import { Link } from '../i18n/LocalLink'
import { useT } from '../i18n/useT'

export default function AboutPage() {
  const { t } = useT()
  return (
    <>
      <PageHero
        title={t('Our Story')}
        subtitle="Casa De Lipe Pool Villa"
        image={site.hero}
        images={site.heroSlides}
        fullHeight
      />
      <section className="section about-content-section">
        <div className="wrap split">
          <div>
            <p className="eyebrow">{t('Welcome to our Casa')}</p>
            <SectionHeading>{t('A tropical beach paradise with contemporary, cosy architecture')}</SectionHeading>
            <p className="lead">
              {t(
                'Casa De Lipe edges on the sunset side of Lipe Island, 80 kilometres west of Satun Province. The island is known as the Maldives of Thailand for its crystal-clear Andaman waters. Lipe sits under the provision of Tarutao National Park — Thailand’s first national marine park.',
              )}
            </p>
            <p className="lead">
              {t(
                'The property offers an exclusive ten-villa experience only. Breathe in the fresh air and dive into tranquil Lipe water — one of the most beautiful coastlines of Thailand. Traverse the private beach of Casa De Lipe and take a plunge in the unending ocean, greeted by the sea life of Tarutao.',
              )}
            </p>
          </div>
          <SiteImage src="/images/about-architecture.webp?v=1" />
        </div>
      </section>
      <section className="section about-content-section" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <SiteImage src={site.story} />
          <div>
            <p className="eyebrow">{t('Getting here')}</p>
            <SectionHeading>{t('Hat Yai or Trang, then the sea')}</SectionHeading>
            <p className="lead">
              {t(
                'Guests travel to Hat Yai International Airport or Trang Airport, then take the resort’s limousine for a seamless drive to Pakbara Pier, followed by the ferry to Koh Lipe. Surrounding islands such as Tarutao and Kai can be visited on the way.',
              )}
            </p>
            <p style={{ marginTop: 28 }}>
              <Link className="book-now" to="/location">
                {t('View location')}
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
