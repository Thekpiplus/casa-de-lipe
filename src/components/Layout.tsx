import { useEffect, useState, type FormEvent } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { DatePicker } from './DatePicker'
import { GuestPicker } from './GuestPicker'
import { HeadManager } from './HeadManager'
import { SiteImage } from './SiteImage'
import { SmoothScroll } from './SmoothScroll'
import { SocialLinks } from './SocialLinks'
import { bookingUrl, diningVenues, site, villas } from '../data/site'
import { LangFlag } from '../i18n/flags'
import { languages, useLanguage, type Lang } from '../i18n/LanguageContext'

const bookingLang: Record<Lang, string> = {
  en: 'en',
  th: 'th',
  zh: 'zh_CN',
}

const nav = [
  { to: '/', label: 'Home' },
  {
    to: '/villas',
    label: 'Villas',
    children: villas.map((v) => ({ to: `/villas/${v.slug}`, label: v.name })),
  },
  {
    to: '/dining',
    label: 'Dining',
    children: diningVenues.map((d) => ({ to: `/dining/${d.slug}`, label: d.name })),
  },
  { to: '/experiences', label: 'Experiences' },
  { to: '/events', label: 'Special Events' },
  { to: '/offers', label: 'Special Offers' },
  { to: '/gallery', label: 'Gallery' },
  {
    to: '/about',
    label: 'About Us',
    children: [
      { to: '/about', label: 'Our Story' },
      { to: '/location', label: 'Location' },
      { to: '/villas-for-sale', label: 'Villas For Sale' },
    ],
  },
  { to: '/contact', label: 'Contact' },
]

function todayISO(offset = 0) {
  const d = new Date()
  d.setDate(d.getDate() + offset)
  return d.toISOString().slice(0, 10)
}

export default function Layout() {
  const location = useLocation()
  const { lang, setLang } = useLanguage()
  const [open, setOpen] = useState(false)
  const [checkIn, setCheckIn] = useState(todayISO(0))
  const [checkOut, setCheckOut] = useState(todayISO(1))
  const [guests, setGuests] = useState('1')

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  function goBook(e?: FormEvent) {
    e?.preventDefault()
    const adults = Number(guests) || 1
    const rooms = Math.max(1, Math.ceil(adults / 2))
    window.location.href = bookingUrl({
      checkIn,
      checkOut,
      rooms,
      adults,
      children: 0,
      language: bookingLang[lang],
    })
  }

  return (
    <>
      <SmoothScroll />
      <HeadManager />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="header">
        <Link to="/" className="logo" aria-label="Casa De Lipe home">
          <SiteImage src={site.logo} />
          <span className="wordmark">
            Casa De Lipe
            <small>Koh Lipe</small>
          </span>
        </Link>
        <nav className="nav" aria-label="Main Menu">
          {nav.map((item) => (
            <div className="nav-item" key={item.label}>
              <NavLink
                to={item.to}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                end={item.to === '/'}
              >
                {item.label}
                {item.children ? <span className="caret" /> : null}
              </NavLink>
              {item.children ? (
                <div className="dropdown">
                  {item.children.map((child) => (
                    <Link key={child.to + child.label} to={child.to}>
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </nav>
        <div className="lang-switch" role="group" aria-label="Language">
          {languages.map((item, index) => (
            <span className="lang-item" key={item.code}>
              {index > 0 ? (
                <span className="lang-divider" aria-hidden="true">
                  |
                </span>
              ) : null}
              <button
                type="button"
                className={`lang-option${item.code === lang ? ' active' : ''}`}
                aria-pressed={item.code === lang}
                onClick={() => setLang(item.code)}
              >
                <LangFlag code={item.code} />
                {item.short}
              </button>
            </span>
          ))}
        </div>
        <button
          className="menu-toggle"
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
        </button>
      </header>

      <nav className={`mobile-nav${open ? ' open' : ''}`}>
        {nav.map((item) => (
          <div key={item.label}>
            <Link to={item.to} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
            {item.children?.map((child) => (
              <Link
                className="sub"
                key={child.to + child.label}
                to={child.to}
                onClick={() => setOpen(false)}
              >
                {child.label}
              </Link>
            ))}
          </div>
        ))}
        <div className="mobile-lang">
          {languages.map((item) => (
            <button
              key={item.code}
              type="button"
              className={item.code === lang ? 'active' : undefined}
              onClick={() => {
                setLang(item.code)
                setOpen(false)
              }}
            >
              <LangFlag code={item.code} />
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      <div className="booking-bar">
        <form className="booking-form" onSubmit={goBook}>
          <div className="book-dates">
            <div className="book-field">
              <svg className="icon-cal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M3 9h18M8 3v4M16 3v4" />
              </svg>
              <div className="book-field-text">
                <DatePicker
                  id="checkin"
                  label="Check-in"
                  value={checkIn}
                  min={todayISO(0)}
                  onChange={(next) => {
                    setCheckIn(next)
                    if (checkOut <= next) {
                      const d = new Date(`${next}T12:00:00`)
                      d.setDate(d.getDate() + 1)
                      const y = d.getFullYear()
                      const m = String(d.getMonth() + 1).padStart(2, '0')
                      const day = String(d.getDate()).padStart(2, '0')
                      setCheckOut(`${y}-${m}-${day}`)
                    }
                  }}
                />
              </div>
            </div>
            <span className="book-date-arrow" aria-hidden="true">
              →
            </span>
            <div className="book-field">
              <svg className="icon-cal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M3 9h18M8 3v4M16 3v4" />
              </svg>
              <div className="book-field-text">
                <DatePicker
                  id="checkout"
                  label="Check-out"
                  value={checkOut}
                  min={checkIn || todayISO(1)}
                  onChange={setCheckOut}
                />
              </div>
            </div>
          </div>
          <div className="book-field book-field-guests">
            <svg className="icon-guest" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <circle cx="12" cy="8" r="3.2" />
              <path d="M5 19c.8-3.2 3.4-5 7-5s6.2 1.8 7 5" />
            </svg>
            <div className="book-field-text">
              <GuestPicker id="guests" value={guests} onChange={setGuests} />
            </div>
          </div>
          <button className="book-check" type="submit">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M3 10h18M8 3v4M16 3v4" strokeLinecap="round" />
              <path d="M9.5 15.5l1.8 1.8 3.7-3.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Check Availability
          </button>
        </form>
      </div>

      <main id="main">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="wrap footer-grid">
          <div>
            <Link to="/" className="footer-logo" aria-label="Casa De Lipe home">
              <SiteImage src={site.logo} />
            </Link>
            <h3>The only sunset-side pool villa residence on Koh Lipe.</h3>
            <p>
              An exclusive ten-villa retreat on the west shore of Lipe Island, where private luxury,
              a private beach, and the spirit of the Andaman come together.
            </p>
          </div>
          <div>
            <p className="col-title">Explore</p>
            <ul>
              <li>
                <Link to="/villas">Villas</Link>
              </li>
              <li>
                <Link to="/dining">Dining</Link>
              </li>
              <li>
                <Link to="/experiences">Experiences</Link>
              </li>
              <li>
                <Link to="/events">Weddings</Link>
              </li>
              <li>
                <Link to="/offers">Special Offers</Link>
              </li>
              <li>
                <Link to="/gallery">Gallery</Link>
              </li>
              <li>
                <Link to="/about">Our Story</Link>
              </li>
              <li>
                <Link to="/location">Location</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
              <li>
                <Link to="/contact#faq">FAQ</Link>
              </li>
              <li>
                <Link to="/villas-for-sale">Villas For Sale</Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="col-title">Contact</p>
            <p>
              <a href={site.maps} target="_blank" rel="noreferrer">
                {site.address}
              </a>
            </p>
            <p>
              <a href={site.phoneHref}>{site.phone}</a>
            </p>
            <p>
              <a href={site.emailHref}>{site.email}</a>
            </p>
            <SocialLinks />
          </div>
        </div>
        <div className="wrap legal">
          <span>© {new Date().getFullYear()} Casa De Lipe Pool Villa. All Rights Reserved.</span>
          <nav className="legal-links" aria-label="Legal">
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/terms">Terms &amp; Conditions</Link>
            <Link to="/privacy">Privacy Policy</Link>
          </nav>
          <span className="legal-credit">
            Hotel Website Design By{' '}
            <a
              className="legal-credit-logo"
              href="https://thekpiplus.com"
              target="_blank"
              rel="noreferrer"
              aria-label="The KPI Plus"
            >
              <SiteImage src="/images/the-kpi-plus-logo.png" width={148} height={36} />
            </a>
          </span>
          <span>Koh Lipe, Satun, Thailand</span>
        </div>
      </footer>
    </>
  )
}
