import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import PageHero from '../components/PageHero'
import { site } from '../data/site'

type Section = { title: string; body: string[] }

function LegalLayout({ title, intro, sections }: { title: string; intro: string; sections: Section[] }) {
  return (
    <>
      <PageHero
        title={title}
        subtitle="Casa De Lipe Pool Villa"
        image="/images/contact-hero.webp?v=1"
        imageClassName="focus-contact-hero"
      />
      <section className="section legal-section">
        <div className="wrap legal-content">
          <p className="lead">{intro}</p>
          {sections.map((section) => (
            <div key={section.title}>
              <SectionHeading>{section.title}</SectionHeading>
              {section.body.map((line) => (
                <p className="lead" key={line}>
                  {line}
                </p>
              ))}
            </div>
          ))}
          <SectionHeading>Contact</SectionHeading>
          <p className="lead">
            Casa De Lipe Pool Villa, {site.address}. Telephone{' '}
            <a href={site.phoneHref}>{site.phone}</a>, email <a href={site.emailHref}>{site.email}</a>.
            See also our <Link to="/contact">contact page</Link>.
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
          body: ['These terms are governed by the laws of the Kingdom of Thailand.'],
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
            'When you send an enquiry, the details you enter (name, email, telephone, dates and message) are passed to your own email app and sent to us by email. We use them only to answer your enquiry and arrange your stay.',
            'Reservations are handled by our booking engine provider, Hoteliers.Guru, which processes guest and payment details under its own privacy policy.',
            'Your language preference is stored in your browser so the site remembers it. We do not sell personal information.',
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
