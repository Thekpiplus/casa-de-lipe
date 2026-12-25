import { useEffect, useState, type FormEvent } from 'react'
import { Outlet, Link as RouterLink, useLocation } from 'react-router-dom'
import { analyticsAvailable, trackEvent } from '../analytics'
import { CookieBanner, OPEN_COOKIE_SETTINGS_EVENT } from './CookieBanner'
import { DatePicker } from './DatePicker'
import { FloatingCta } from './FloatingCta'
import { GuestPicker } from './GuestPicker'
import { HeadManager } from './HeadManager'
import { SiteImage } from './SiteImage'
import { SmoothScroll } from './SmoothScroll'
import { SocialLinks } from './SocialLinks'
import { bookingUrl, diningVenues, site, villas } from '../data/site'
import { loadLanguage } from '../i18n/dictionaries'
import { LangFlag } from '../i18n/flags'
import { LanguageProvider, languages, type Lang } from '../i18n/LanguageContext'
import { Link, NavLink } from '../i18n/LocalLink'
import { LANG_TAG, langFromPath, localizePath } from '../i18n/paths'
import { keepThaiWords } from '../i18n/thaiNoBreak'
import { useT } from '../i18n/useT'
import { findPageMeta } from '../seo'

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

const footerLinks: [string, string][] = [
  ['/villas', 'Villas'],
  ['/dining', 'Dining'],
  ['/experiences', 'Experiences'],
  ['/events', 'Weddings'],
  ['/offers', 'Special Offers'],
  ['/gallery', 'Gallery'],
  ['/about', 'Our Story'],
  ['/location', 'Location'],
  ['/contact', 'Contact'],
  ['/contact#faq', 'FAQ'],
  ['/villas-for-sale', 'Villas For Sale'],
]

function todayISO(offset = 0) {
  const d = new Date()
  d.setDate(d.getDate() + offset)
  return d.toISOString().slice(0, 10)
}

export default function Layout() {
  const { pathname } = useLocation()
  return (
    <LanguageProvider lang={langFromPath(pathname)}>
      <SiteLayout />
    </LanguageProvider>
  )
}

function SiteLayout() {
  const location = useLocation()
  const { t, lang } = useT()
  const [open, setOpen] = useState(false)
  const isMissing = findPageMeta(location.pathname).path === '/404'
  const switchTo = (code: Lang) =>
    isMissing ? localizePath('/', code) : localizePath(location.pathname, code) + location.search + location.hash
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
    trackEvent('booking_click', { source: 'booking_bar', adults })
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
        {t('Skip to content')}
      </a>
      <header className="header">
        <Link to="/" className="logo" aria-label={t('Casa De Lipe home')}>
          <SiteImage src={site.logo} priority />
          <span className="wordmark">
            Casa De Lipe
            <small>{t('Koh Lipe')}</small>
          </span>
        </Link>
        <nav className="nav" aria-label={t('Main Menu')}>
          {nav.map((item) => (
            <div className="nav-item" key={item.label}>
              <NavLink
                to={item.to}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                end={item.to === '/'}
              >
                {t(item.label)}
                {item.children ? <span className="caret" /> : null}
              </NavLink>
              {item.children ? (
                <div className="dropdown">
                  {item.children.map((child) => (
                    <Link key={child.to + child.label} to={child.to}>
                      {t(child.label)}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </nav>
        <div className="lang-switch" role="group" aria-label={t('Language')}>
          {languages.map((item, index) => (
            <span className="lang-item" key={item.code}>
              {index > 0 ? (
                <span className="lang-divider" aria-hidden="true">
                  |
                </span>
              ) : null}
              <RouterLink
                to={switchTo(item.code)}
                className={`lang-option${item.code === lang ? ' active' : ''}`}
                aria-current={item.code === lang ? 'true' : undefined}
                aria-label={item.label}
                hrefLang={LANG_TAG[item.code]}
                lang={LANG_TAG[item.code]}
                onPointerEnter={() => void loadLanguage(item.code)}
                onFocus={() => void loadLanguage(item.code)}
              >
                <LangFlag code={item.code} />
                {item.short}
              </RouterLink>
            </span>
          ))}
        </div>
        <button
          className="menu-toggle"
          aria-label={t('Open menu')}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
        </button>
      </header>

      <nav className={`mobile-nav${open ? ' open' : ''}`}>
        {nav.map((item) => (
          <div key={item.label}>
            <Link to={item.to} onClick={() => setOpen(false)}>
              {t(item.label)}
            </Link>
            {item.children?.map((child) => (
              <Link
                className="sub"
                key={child.to + child.label}
                to={child.to}
                onClick={() => setOpen(false)}
              >
                {t(child.label)}
              </Link>
            ))}
          </div>
        ))}
        <div className="mobile-lang">
          {languages.map((item) => (
            <RouterLink
              key={item.code}
              to={switchTo(item.code)}
              className={item.code === lang ? 'active' : undefined}
              aria-current={item.code === lang ? 'true' : undefined}
              hrefLang={LANG_TAG[item.code]}
              lang={LANG_TAG[item.code]}
              onPointerDown={() => void loadLanguage(item.code)}
              onClick={() => setOpen(false)}
            >
              <LangFlag code={item.code} />
              {item.label}
            </RouterLink>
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
                  label={t('Check-in')}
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
                  label={t('Check-out')}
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
            {t('Check Availability')}
          </button>
        </form>
      </div>

      <main id="main">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="wrap footer-grid">
          <div>
            <Link to="/" className="footer-logo" aria-label={t('Casa De Lipe home')}>
              <SiteImage src={site.logo} />
            </Link>
            <h3>{keepThaiWords(t('The only sunset-side pool villa residence on Koh Lipe.'))}</h3>
            <p>
              {t(
                'An exclusive ten-villa retreat on the west shore of Lipe Island, where private luxury, a private beach, and the spirit of the Andaman come together.',
              )}
            </p>
          </div>
          <div>
            <p className="col-title">{t('Explore')}</p>
            <ul>
              {footerLinks.map(([to, label]) => (
                <li key={to}>
                  <Link to={to}>{t(label)}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="col-title">{t('Contact')}</p>
            <p>
              <a href={site.maps} target="_blank" rel="noreferrer">
                {t(site.address)}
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
          <span>{t('© {year} Casa De Lipe Pool Villa. All Rights Reserved.', { year: new Date().getFullYear() })}</span>
          <nav className="legal-links" aria-label={t('Legal')}>
            <Link to="/about">{t('About Us')}</Link>
            <Link to="/contact">{t('Contact')}</Link>
            <Link to="/terms">{t('Terms & Conditions')}</Link>
            <Link to="/privacy">{t('Privacy Policy')}</Link>
            {analyticsAvailable ? (
              <button
                type="button"
                className="legal-links-button"
                onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT))}
              >
                {t('Cookie settings')}
              </button>
            ) : null}
          </nav>
          <span className="legal-credit">
            {t('Hotel Website Design By')}{' '}
            <a
              className="legal-credit-logo"
              href="https://thekpiplus.com"
              target="_blank"
              rel="noreferrer"
              aria-label="The KPI Plus"
            >
              <SiteImage src="/images/the-kpi-plus-logo.webp" width={148} height={36} />
            </a>
          </span>
          <span>{t('Koh Lipe, Satun, Thailand')}</span>
        </div>
      </footer>
      <FloatingCta bookingLanguage={bookingLang[lang]} />
      <CookieBanner />
    </>
  )
}
