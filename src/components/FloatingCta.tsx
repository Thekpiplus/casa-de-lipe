import { useEffect, useRef, useState } from 'react'
import { bookingUrl, site } from '../data/site'
import { useT } from '../i18n/useT'
import { WaveLine } from './WaveLine'

const SHOW_AFTER_PX = 320

export function FloatingCta({ bookingLanguage }: { bookingLanguage: string }) {
  const { t } = useT()
  const [visible, setVisible] = useState(false)
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  const shown = visible || open

  return (
    <div
      ref={rootRef}
      className={`float-cta${shown ? ' is-visible' : ''}${open ? ' is-open' : ''}`}
      inert={!shown}
    >
      <div className="float-cta-menu" id="float-cta-menu" hidden={!open}>
        <div className="float-cta-head">
          <p className="eyebrow">{t('Contact')}</p>
          <p className="float-cta-title">{t('How can we help?')}</p>
          <WaveLine className="float-cta-wave" />
        </div>
        <a href={site.social.line} target="_blank" rel="noreferrer" className="float-cta-item is-line">
          <span className="float-cta-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.5 4.2C17.7 2.8 15.1 2 12 2 6.5 2 2 5.6 2 10c0 4 3.6 7.4 8.4 8 .3.1.7.2.8.5.1.2.1.6 0 .9l-.3 1.7c-.1.4.3.8.7.6C16.8 19.6 22 15.3 22 10c0-2.3-1-4.4-2.5-5.8zM8.3 12.7H6.7c-.3 0-.5-.2-.5-.5V8.3c0-.3.2-.5.5-.5s.5.2.5.5v3.4h1.1c.3 0 .5.2.5.5s-.2.5-.5.5zm2.4.5c-.3 0-.5-.2-.5-.5V8.3c0-.3.2-.5.5-.5s.5.2.5.5v4.4c0 .3-.2.5-.5.5zm4.5 0h-2.4c-.3 0-.5-.2-.5-.5V8.3c0-.3.2-.5.5-.5s.5.2.5.5v3.4h1.9c.3 0 .5.2.5.5s-.2.5-.5.5zm3.1-.5c0 .3-.2.5-.5.5s-.5-.2-.5-.5v-1.5l-1.7 2.2c-.1.1-.2.2-.4.2s-.3-.1-.4-.2l-1.7-2.2v1.5c0 .3-.2.5-.5.5s-.5-.2-.5-.5V8.3c0-.2.1-.4.3-.5.2-.1.4-.1.5 0l2.3 2.9 2.3-2.9c.1-.1.3-.1.5 0 .2.1.3.3.3.5v4.4z" />
            </svg>
          </span>
          <span className="float-cta-text">
            <span className="float-cta-label">{t('Chat on LINE')}</span>
            <span className="float-cta-value">{site.lineId}</span>
          </span>
        </a>
        <a href={site.phoneHref} className="float-cta-item">
          <span className="float-cta-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="float-cta-text">
            <span className="float-cta-label">{t('Phone')}</span>
            <span className="float-cta-value">{site.phone}</span>
          </span>
        </a>
        <a href={site.emailHref} className="float-cta-item">
          <span className="float-cta-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m4 7 8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="float-cta-text">
            <span className="float-cta-label">{t('Email')}</span>
            <span className="float-cta-value">{site.email}</span>
          </span>
        </a>
      </div>
      <div className="float-cta-row">
        <button
          type="button"
          className="float-cta-toggle"
          aria-expanded={open}
          aria-controls="float-cta-menu"
          aria-label={open ? t('Close contact options') : t('Contact us')}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M4 5h16v11H9l-5 4z" strokeLinejoin="round" />
              <path d="M8 9.5h8M8 12.5h5" strokeLinecap="round" />
            </svg>
          )}
        </button>
        <a className="float-cta-book" href={bookingUrl({ language: bookingLanguage })} target="_blank" rel="noreferrer">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M3 10h18M8 3v4M16 3v4" strokeLinecap="round" />
          </svg>
          {t('Book Now')}
        </a>
      </div>
    </div>
  )
}
