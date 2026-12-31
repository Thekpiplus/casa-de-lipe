import { analyticsAvailable } from '../analytics'
import { SectionHeading } from '../components/SectionHeading'
import PageHero from '../components/PageHero'
import { site } from '../data/site'
import { Link } from '../i18n/LocalLink'
import { useT } from '../i18n/useT'

type Section = { title: string; body: string[] }

function LegalLayout({ title, intro, sections }: { title: string; intro: string; sections: Section[] }) {
  const { t, tn } = useT()
  return (
    <>
      <PageHero
        title={t(title)}
        subtitle="Casa De Lipe Pool Villa"
        image="/images/contact-hero.webp?v=1"
        imageClassName="focus-contact-hero"
      />
      <section className="section legal-section">
        <div className="wrap legal-content">
          <p className="lead">{t(intro)}</p>
          {sections.map((section) => (
            <div key={section.title}>
              <SectionHeading>{t(section.title)}</SectionHeading>
              {section.body.map((line) => (
                <p className="lead" key={line}>
                  {t(line)}
                </p>
              ))}
            </div>
          ))}
          <SectionHeading>{t('Contact')}</SectionHeading>
          <p className="lead">
            {tn('Casa De Lipe Pool Villa, {address}. Telephone {phone}, email {email}. See also our {contact}.', {
              address: t(site.address),
              phone: <a href={site.phoneHref}>{site.phone}</a>,
              email: <a href={site.emailHref}>{site.email}</a>,
              contact: <Link to="/contact">{t('contact page')}</Link>,
            })}
          </p>
        </div>
      </section>
    </>
  )
}

export function TermsPage() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      intro="These terms apply to the use of casadelipe.com and to reservations made directly with Casa De Lipe Pool Villa, Koh Lipe, Satun, Thailand."
      sections={[
        {
          title: 'Reservations',
          body: [
            'Online reservations are processed through our secure booking engine operated by Hoteliers.Guru. Rates, inclusions and cancellation conditions shown at the time of booking form part of your reservation.',
            'Reservations made by email, telephone or LINE are confirmed only once you receive a written confirmation from the resort.',
          ],
        },
        {
          title: 'Check-in, cancellations and changes',
          body: [
            'Check-in is from 2:00 PM to 8:00 PM. Check-out is from 6:00 AM to 11:00 AM. Please tell us your arrival time if you expect to reach the island later in the afternoon.',
            'Cancellation, deposit and no-show conditions depend on the rate you book and are stated in your booking confirmation. Please contact us as early as possible if your plans change.',
            'Island tours, catamaran trips and kayaking depend on tides and weather. The resort may reschedule or cancel an activity for safety reasons.',
          ],
        },
        {
          title: 'Website content',
          body: [
            'Photographs, text and logos on this website belong to Casa De Lipe Pool Villa or their respective owners and may not be reused commercially without permission. Search engines may index this content; use for AI model training is not permitted (see robots.txt).',
            'We keep the information on this website accurate, but villa features, menus, opening hours and prices may change without notice.',
          ],
        },
        {
          title: 'Governing law',
          body: [
            'These terms are governed by the laws of the Kingdom of Thailand.',
            'The Thai and Chinese versions of this website are translations for convenience. If they differ from the English version, the English version applies.',
          ],
        },
      ]}
    />
  )
}

export function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      intro="This policy explains what personal information Casa De Lipe Pool Villa collects through casadelipe.com and how it is used."
      sections={[
        {
          title: 'Information we collect',
          body: [
            'When you send an enquiry, the details you enter (name, email, telephone, dates and message) are sent securely from our website to the residence by email. We use them only to answer your enquiry and arrange your stay, and delete them when they are no longer needed.',
            'Reservations are handled by our booking engine provider, Hoteliers.Guru, which processes guest and payment details under its own privacy policy.',
            'The language you choose is part of the page address (for example /th for Thai), so no cookie or browser storage is needed to remember it. We do not sell personal information.',
          ],
        },
        {
          title: 'Cookies and browser storage',
          body: [
            analyticsAvailable
              ? 'With your permission, casadelipe.com uses Google Analytics to count visits and see which pages guests find useful. It sets cookies (_ga) holding a random ID for up to two years, and the usage data is processed by Google. You can change your choice at any time with Cookie settings at the bottom of every page. We never use advertising cookies.'
              : 'casadelipe.com does not use advertising, analytics or tracking cookies.',
            'When you accept or close the cookie notice, your browser stores one small item (casa-cookie-consent) so the notice is not shown again. It holds only your choice and the date, and you can remove it at any time by clearing your browser data.',
            'Fonts are loaded from Google Fonts, which receives your IP address in order to deliver them. Our booking engine (Hoteliers.Guru), Google Maps, LINE, Facebook and Instagram may set their own cookies when you open them, under their own privacy policies.',
          ],
        },
        {
          title: 'Your rights',
          body: [
            'You may ask us to access, correct or delete the personal information we hold about you, in line with the Thai Personal Data Protection Act (PDPA). Email us and we will respond promptly.',
          ],
        },
      ]}
    />
  )
}
