import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import { trackEvent } from '../analytics'
import PageHero from '../components/PageHero'
import { SocialLinks } from '../components/SocialLinks'
import { experiences, faqs, site, villas, weddings } from '../data/site'
import { addDays, isISODate, resortToday } from '../dates'
import { keepThaiWords } from '../i18n/thaiNoBreak'
import { useT } from '../i18n/useT'
import type Lenis from 'lenis'

const interests = [
  { value: 'booking', label: 'Villa reservation' },
  ...[...experiences, ...weddings].map((item) => ({ value: item.slug, label: item.name })),
  { value: 'offer', label: 'Special offer' },
  { value: 'sale', label: 'Villa for sale' },
]

/** Both wedding packages host up to 30 guests. */
const weddingGroups = ['2', '3–5', '6–10', '11–20', '21–30']
const isWedding = (interest: string) => weddings.some((w) => w.slug === interest)

/** Bottom edge of the header and booking bar while they stick to the top of the screen. */
function stickyOffset() {
  let bottom = 0
  for (const el of document.querySelectorAll<HTMLElement>('.header, .booking-bar')) {
    const style = getComputedStyle(el)
    if (style.position === 'sticky' || style.position === 'fixed') {
      bottom = Math.max(bottom, (parseFloat(style.top) || 0) + el.offsetHeight)
    }
  }
  return bottom
}

export default function ContactPage() {
  const { t, lang } = useT()
  const [params] = useSearchParams()
  const location = useLocation()
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [mailtoHref, setMailtoHref] = useState<string>(site.emailHref)
  const openedAt = useRef(Date.now())
  const trapRef = useRef<HTMLInputElement>(null)
  const formRef = useRef<HTMLDivElement>(null)
  const today = resortToday()
  const defaults = useMemo(() => {
    const date = (key: string) => {
      const value = params.get(key) ?? ''
      return isISODate(value) && value >= resortToday() ? value : ''
    }
    const checkIn = date('checkIn')
    const checkOut = date('checkOut')
    const interest =
      [params.get('experience'), params.get('wedding'), params.get('intent')].find((value) =>
        interests.some((item) => item.value === value),
      ) ?? 'booking'
    const guests = params.get('guests') ?? ''
    const villa = params.get('villa') ?? ''
    return {
      checkIn,
      checkOut: checkOut > (checkIn || resortToday()) ? checkOut : '',
      guests: isWedding(interest)
        ? weddingGroups.includes(guests) ? guests : weddingGroups[0]
        : /^[1-6]$/.test(guests) ? guests : '1',
      villa: villas.some((v) => v.slug === villa) ? villa : '',
      interest,
      linked: ['intent', 'experience', 'wedding', 'villa', 'checkIn'].some((key) => params.has(key)),
    }
  }, [params])
  const [checkIn, setCheckIn] = useState(defaults.checkIn)
  const [checkOut, setCheckOut] = useState(defaults.checkOut)
  const [interest, setInterest] = useState(defaults.interest)
  const [guests, setGuests] = useState(defaults.guests)

  useEffect(() => {
    if (location.hash === '#faq') {
      const el = document.getElementById('faq')
      if (!el) return
      const lenis = (window as Window & { __lenis?: Lenis }).__lenis
      const id = window.setTimeout(() => {
        if (lenis) lenis.scrollTo(el, { offset: -24 })
        else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 80)
      return () => window.clearTimeout(id)
    }
    // Enquiry buttons elsewhere on the site lead straight to the form.
    if (!defaults.linked) return
    const id = window.setTimeout(() => {
      const el = formRef.current
      if (!el) return
      const top = el.getBoundingClientRect().top + window.scrollY - stickyOffset() - 16
      const lenis = (window as Window & { __lenis?: Lenis }).__lenis
      if (lenis) lenis.scrollTo(top, { immediate: true })
      else window.scrollTo(0, top)
    }, 80)
    return () => window.clearTimeout(id)
  }, [location.hash, defaults.linked])

  function changeCheckIn(next: string) {
    setCheckIn(next)
    if (checkOut && isISODate(next) && checkOut <= next) setCheckOut(addDays(next, 1))
  }

  function changeInterest(next: string) {
    if (isWedding(next) !== isWedding(interest)) setGuests(isWedding(next) ? weddingGroups[0] : '1')
    setInterest(next)
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'sending') return
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    data.website = trapRef.current?.value ?? ''
    const interestId = data.interest
    // Staff read the enquiry in English; analytics keeps the stable id.
    data.villa = villas.find((v) => v.slug === data.villa)?.name ?? ''
    data.interest = interests.find((item) => item.value === interestId)?.label ?? interestId
    const body = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Guests: ${data.guests}`,
      `Check-in: ${data.checkIn}`,
      `Check-out: ${data.checkOut}`,
      `Villa: ${data.villa}`,
      `Interest: ${data.interest}`,
      '',
      data.message ?? '',
    ].join('\n')
    setMailtoHref(
      `${site.emailHref}?subject=${encodeURIComponent('Casa De Lipe enquiry')}&body=${encodeURIComponent(body)}`,
    )
    setStatus('sending')
    try {
      const res = await fetch('/api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, lang, elapsed: Date.now() - openedAt.current }),
      })
      const json = (await res.json().catch(() => null)) as { ok?: boolean } | null
      if (!res.ok || !json?.ok) throw new Error(String(res.status))
      setStatus('sent')
      trackEvent('generate_lead', { form: 'contact', interest: interestId })
      form.reset()
      setCheckIn(defaults.checkIn)
      setCheckOut(defaults.checkOut)
      setInterest(defaults.interest)
      setGuests(defaults.guests)
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <PageHero
        title={t('Contact')}
        subtitle="Casa De Lipe Pool Villa"
        image="/images/contact-hero.webp?v=1"
        imageClassName="focus-contact-hero"
        fullHeight
      />

      <section className="section contact-section">
        <div className="wrap">
          <div className="offers-head">
            <p className="eyebrow">{t('Write to the residence')}</p>
            <SectionHeading align="center">{t('We will hold your villa and arrange the rest')}</SectionHeading>
            <p className="lead contact-lead">
              {t(
                'Tell us your dates, preferred villa, and any dinners, tours, or transfers. Our hosts reply directly from Casa De Lipe.',
              )}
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
              <span className="contact-info-label">{t('Address')}</span>
              <strong>{t(site.address)}</strong>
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
              <span className="contact-info-label">{t('Phone')}</span>
              <strong>{site.phone}</strong>
            </a>
            <a className="contact-info-card" href={site.emailHref}>
              <span className="contact-info-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" />
                  <path d="M4 7l8 6 8-6" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="contact-info-label">{t('Email')}</span>
              <strong>{site.email}</strong>
            </a>
            <div className="contact-info-card">
              <span className="contact-info-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <circle cx="12" cy="12" r="3.2" />
                  <path d="M12 4.5v2.2M12 17.3v2.2M4.5 12h2.2M17.3 12h2.2M6.7 6.7l1.6 1.6M15.7 15.7l1.6 1.6M17.3 6.7l-1.6 1.6M8.3 15.7l-1.6 1.6" strokeLinecap="round" />
                </svg>
              </span>
              <span className="contact-info-label">{t('Follow')}</span>
              <SocialLinks />
            </div>
          </div>

          <div className="contact-main-grid">
            <div className="contact-form-panel" id="enquiry" ref={formRef}>
              <div aria-live="polite">
                {status === 'sent' ? (
                  <p className="notice">
                    {t('Thank you. Your enquiry has been sent and our hosts will reply to you by email soon.')}
                  </p>
                ) : null}
                {status === 'error' ? (
                  <p className="notice notice-error">
                    {t('We could not send your enquiry just now.')}{' '}
                    <a href={mailtoHref}>{t('Send it from your email app instead')}</a>
                    {' '}
                    {t('or call us on {phone}.', { phone: site.phone })}
                  </p>
                ) : null}
              </div>
              <form
                className="form"
                onSubmit={onSubmit}
                toolname="send_enquiry"
                tooldescription="Send an enquiry to Casa De Lipe Pool Villa about a reservation, experience, wedding or villa purchase. The hosts reply to the guest by email."
              >
                {/* Unnamed, so the WebMCP tool does not offer this spam trap to agents. */}
                <input
                  ref={trapRef}
                  className="form-trap"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <div className="form-row">
                  <input
                    name="name"
                    required
                    autoComplete="name"
                    placeholder={t('Full name')}
                    aria-label={t('Full name')}
                  />
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder={t('Email')}
                    aria-label={t('Email')}
                  />
                </div>
                <div className="form-row">
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder={t('Telephone')}
                    aria-label={t('Telephone')}
                  />
                  <select
                    name="guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    aria-label={t('Guests')}
                  >
                    {isWedding(interest)
                      ? weddingGroups.map((group) => (
                          <option key={group} value={group}>
                            {t('{n} guests', { n: group })}
                          </option>
                        ))
                      : [1, 2, 3, 4, 5, 6, '7+'].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? t('Adult') : t('Adults')}
                          </option>
                        ))}
                  </select>
                </div>
                <div className="form-row">
                  <label className="form-field">
                    <span>{t('Check-in')}</span>
                    <input
                      name="checkIn"
                      type="date"
                      min={today}
                      value={checkIn}
                      onChange={(e) => changeCheckIn(e.target.value)}
                    />
                  </label>
                  <label className="form-field">
                    <span>{t('Check-out')}</span>
                    <input
                      name="checkOut"
                      type="date"
                      min={addDays(isISODate(checkIn) && checkIn > today ? checkIn : today, 1)}
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                    />
                  </label>
                </div>
                <div className="form-row">
                  <select name="villa" defaultValue={defaults.villa} aria-label={t('Villa')}>
                    <option value="">{t('Any villa')}</option>
                    {villas.map((v) => (
                      <option key={v.slug} value={v.slug}>
                        {t(v.name)}
                      </option>
                    ))}
                  </select>
                  <select
                    name="interest"
                    aria-label={t('Enquiry type')}
                    value={interest}
                    onChange={(e) => changeInterest(e.target.value)}
                  >
                    {interests.map((item) => (
                      <option key={item.value} value={item.value}>
                        {t(item.label)}
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  name="message"
                  placeholder={t('Tell us about your stay')}
                  aria-label={t('Tell us about your stay')}
                />
                <button className="book-now" type="submit" disabled={status === 'sending'}>
                  {status === 'sending' ? t('Sending…') : t('Send enquiry')}
                </button>
              </form>
            </div>

            <aside className="contact-map-panel">
              <p className="eyebrow">{t('Location')}</p>
              <h3>{keepThaiWords(t('Find us on the sunset shore'))}</h3>
              <p>{t('Casa De Lipe sits on the north-west coast of Koh Lipe near Sunset Beach.')}</p>
              <div className="contact-google-frame">
                <iframe
                  className="map-embed contact-google-embed"
                  title={t('Casa De Lipe Google Map')}
                  src="https://maps.google.com/maps?q=Casa%20De%20Lipe%20Koh%20Lipe&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <a className="text-link" href={site.maps} target="_blank" rel="noreferrer">
                {t('Open in Google Maps')}
              </a>
            </aside>
          </div>
        </div>
      </section>

      <section className="section contact-faq-section" id="faq">
        <div className="wrap contact-faq-wrap">
          <div className="offers-head">
            <p className="eyebrow">{t('Good to know')}</p>
            <SectionHeading align="center">{t('Questions before you arrive')}</SectionHeading>
          </div>
          <div className="faq">
            {faqs.map((item) => (
              <details key={item.q}>
                <summary>
                  {t(item.q)}
                  <span>+</span>
                </summary>
                <p>{t(item.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
