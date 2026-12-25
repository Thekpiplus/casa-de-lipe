import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import PageHero from '../components/PageHero'
import { SocialLinks } from '../components/SocialLinks'
import { experiences, faqs, site, villas, weddings } from '../data/site'
import type Lenis from 'lenis'

export default function ContactPage() {
  const [params] = useSearchParams()
  const location = useLocation()
  const [sent, setSent] = useState(false)
  const defaults = useMemo(
    () => ({
      checkIn: params.get('checkIn') ?? '',
      checkOut: params.get('checkOut') ?? '',
      guests: params.get('guests') ?? '1',
      villa: params.get('villa') ?? '',
      experience: params.get('experience') ?? '',
      wedding: params.get('wedding') ?? '',
      intent: params.get('intent') ?? 'general',
    }),
    [params],
  )

  useEffect(() => {
    if (location.hash !== '#faq') return
    const el = document.getElementById('faq')
    if (!el) return
    const lenis = (window as Window & { __lenis?: Lenis }).__lenis
    window.setTimeout(() => {
      if (lenis) lenis.scrollTo(el, { offset: -24 })
      else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 80)
  }, [location.hash])

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const body = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Phone: ${data.get('phone')}`,
      `Guests: ${data.get('guests')}`,
      `Check-in: ${data.get('checkIn')}`,
      `Check-out: ${data.get('checkOut')}`,
      `Villa: ${data.get('villa')}`,
      `Interest: ${data.get('interest')}`,
      '',
      String(data.get('message') ?? ''),
    ].join('\n')
    window.location.href = `${site.emailHref}?subject=${encodeURIComponent('Casa De Lipe enquiry')}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <>
      <PageHero
        title="Contact"
        subtitle="Casa De Lipe Pool Villa"
        image="/images/contact-hero.webp?v=1"
        imageClassName="focus-contact-hero"
        fullHeight
      />

      <section className="section contact-section">
        <div className="wrap">
          <div className="offers-head">
            <p className="eyebrow">Write to the residence</p>
            <SectionHeading align="center">We will hold your villa and arrange the rest</SectionHeading>
            <p className="lead contact-lead">
              Tell us your dates, preferred villa, and any dinners, tours, or transfers. Our hosts
              reply directly from Casa De Lipe.
            </p>
          </div>

          <div className="contact-info-row">
            <a className="contact-info-card" href={site.maps} target="_blank" rel="noreferrer">
              <span className="contact-info-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11z" />
                  <circle cx="12" cy="10" r="2.4" />
                </svg>
              </span>
              <span className="contact-info-label">Address</span>
              <strong>{site.address}</strong>
            </a>
            <a className="contact-info-card" href={site.phoneHref}>
              <span className="contact-info-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path
                    d="M7.5 4.5h3l1.2 3.2-1.8 1.2a12 12 0 0 0 5.2 5.2l1.2-1.8 3.2 1.2v3a1.8 1.8 0 0 1-2 1.8A14.5 14.5 0 0 1 5.7 6.5a1.8 1.8 0 0 1 1.8-2z"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="contact-info-label">Phone</span>
              <strong>{site.phone}</strong>
            </a>
            <a className="contact-info-card" href={site.emailHref}>
              <span className="contact-info-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" />
                  <path d="M4 7l8 6 8-6" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="contact-info-label">Email</span>
              <strong>{site.email}</strong>
            </a>
            <div className="contact-info-card">
              <span className="contact-info-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <circle cx="12" cy="12" r="3.2" />
                  <path d="M12 4.5v2.2M12 17.3v2.2M4.5 12h2.2M17.3 12h2.2M6.7 6.7l1.6 1.6M15.7 15.7l1.6 1.6M17.3 6.7l-1.6 1.6M8.3 15.7l-1.6 1.6" strokeLinecap="round" />
                </svg>
              </span>
              <span className="contact-info-label">Follow</span>
              <SocialLinks />
            </div>
          </div>

          <div className="contact-main-grid">
            <div className="contact-form-panel">
              {sent ? (
                <p className="notice">Your mail app should open with the enquiry ready to send.</p>
              ) : null}
              <form
                className="form"
                onSubmit={onSubmit}
                toolname="send_enquiry"
                tooldescription="Prepare an email enquiry to Casa De Lipe Pool Villa about a reservation, experience, wedding or villa purchase. Opens the guest's mail app with the enquiry filled in."
              >
                <div className="form-row">
                  <input name="name" required placeholder="Full name" />
                  <input name="email" type="email" required placeholder="Email" />
                </div>
                <div className="form-row">
                  <input name="phone" placeholder="Telephone" />
                  <select name="guests" defaultValue={defaults.guests}>
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'Adult' : 'Adults'}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-row">
                  <input name="checkIn" type="date" defaultValue={defaults.checkIn} />
                  <input name="checkOut" type="date" defaultValue={defaults.checkOut} />
                </div>
                <div className="form-row">
                  <select name="villa" defaultValue={defaults.villa}>
                    <option value="">Any villa</option>
                    {villas.map((v) => (
                      <option key={v.slug} value={v.slug}>
                        {v.name}
                      </option>
                    ))}
                  </select>
                  <select
                    name="interest"
                    defaultValue={
                      defaults.experience ||
                      defaults.wedding ||
                      (defaults.intent === 'general' ? 'booking' : defaults.intent)
                    }
                  >
                    <option value="booking">Villa reservation</option>
                    {experiences.map((item) => (
                      <option key={item.slug} value={item.slug}>
                        {item.name}
                      </option>
                    ))}
                    {weddings.map((item) => (
                      <option key={item.slug} value={item.slug}>
                        {item.name}
                      </option>
                    ))}
                    <option value="offer">Special offer</option>
                    <option value="sale">Villa for sale</option>
                  </select>
                </div>
                <textarea name="message" placeholder="Tell us about your stay" />
                <button className="book-now" type="submit">
                  Send enquiry
                </button>
              </form>
            </div>

            <aside className="contact-map-panel">
              <p className="eyebrow">Location</p>
              <h3>Find us on the sunset shore</h3>
              <p>
                Casa De Lipe sits on the north-west coast of Koh Lipe near Sunset Beach.
              </p>
              <div className="contact-google-frame">
                <iframe
                  className="map-embed contact-google-embed"
                  title="Casa De Lipe Google Map"
                  src="https://maps.google.com/maps?q=Casa%20De%20Lipe%20Koh%20Lipe&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <a className="text-link" href={site.maps} target="_blank" rel="noreferrer">
                Open in Google Maps
              </a>
            </aside>
          </div>
        </div>
      </section>

      <section className="section contact-faq-section" id="faq">
        <div className="wrap contact-faq-wrap">
          <div className="offers-head">
            <p className="eyebrow">Good to know</p>
            <SectionHeading align="center">Questions before you arrive</SectionHeading>
          </div>
          <div className="faq">
            {faqs.map((item) => (
              <details key={item.q}>
                <summary>
                  {item.q}
                  <span>+</span>
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
