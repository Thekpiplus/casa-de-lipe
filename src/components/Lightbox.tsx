import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import type Lenis from 'lenis'
import { useSlideSwipe } from '../hooks/useSlideSwipe'
import { useT } from '../i18n/useT'
import { SiteImage } from './SiteImage'

type Props = {
  photos: string[]
  index: number
  onChange: (index: number) => void
  onClose: () => void
}

/** Full-screen photo viewer: arrow buttons, arrow keys and swipes move between photos; Esc closes. */
export function Lightbox({ photos, index, onChange, onClose }: Props) {
  const { t } = useT()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const pressedAt = useRef<{ x: number; y: number; backdrop: boolean } | null>(null)
  const count = photos.length
  const step = (by: number) => onChange((index + by + count) % count)

  const { bindIndex, swipeHandlers } = useSlideSwipe({ enabled: true, length: count, onChange })
  bindIndex(index)

  const latest = useRef({ step, onClose, count })
  useEffect(() => {
    latest.current = { step, onClose, count }
  })

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    const lenis = (window as Window & { __lenis?: Lenis }).__lenis
    const root = document.documentElement
    const overflow = root.style.overflow
    lenis?.stop()
    root.style.overflow = 'hidden'
    closeRef.current?.focus({ preventScroll: true })

    const onKey = (e: KeyboardEvent) => {
      const { step, onClose, count } = latest.current
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight' && count > 1) step(1)
      else if (e.key === 'ArrowLeft' && count > 1) step(-1)
      else if (e.key === 'Tab') {
        const buttons = Array.from(dialogRef.current?.querySelectorAll('button') ?? [])
        if (!buttons.length) return
        const at = buttons.indexOf(document.activeElement as HTMLButtonElement)
        const next = at < 0 ? 0 : (at + (e.shiftKey ? -1 : 1) + buttons.length) % buttons.length
        buttons[next].focus()
      } else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      root.style.overflow = overflow
      lenis?.start()
      opener?.focus({ preventScroll: true })
    }
  }, [])

  return createPortal(
    <div
      ref={dialogRef}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={t('Photo viewer')}
      {...swipeHandlers}
      onPointerDownCapture={(e) => {
        pressedAt.current = { x: e.clientX, y: e.clientY, backdrop: e.target === e.currentTarget }
      }}
      onClick={(e) => {
        // Swipes capture the pointer and end in a click on this element, so judge by where the press began.
        const from = pressedAt.current
        pressedAt.current = null
        if (from?.backdrop && Math.hypot(e.clientX - from.x, e.clientY - from.y) <= 8) onClose()
      }}
    >
      <button ref={closeRef} className="lightbox-close" type="button" aria-label={t('Close')} onClick={onClose}>
        ×
      </button>
      <SiteImage key={photos[index]} src={photos[index]} sizes="(max-width: 1200px) 92vw, 1100px" priority draggable={false} />
      {count > 1 ? (
        <>
          <button className="lightbox-nav lightbox-prev" type="button" aria-label={t('Previous photo')} onClick={() => step(-1)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <p className="lightbox-count" aria-live="polite">
            {index + 1} / {count}
          </p>
          <button className="lightbox-nav lightbox-next" type="button" aria-label={t('Next photo')} onClick={() => step(1)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      ) : null}
    </div>,
    document.body,
  )
}
