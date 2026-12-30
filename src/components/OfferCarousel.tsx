import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import type { Villa } from '../data/site'
import { CardLink, Link, useLocalizedNavigate } from '../i18n/LocalLink'
import { keepThaiWords } from '../i18n/thaiNoBreak'
import { useT } from '../i18n/useT'
import { SiteImage } from './SiteImage'

const GAP = 16
const SIDE_PAD = 20
const DRAG_THRESHOLD = 8

type Props = {
  villas: Villa[]
}

function cardsPerView() {
  const w = window.innerWidth
  if (w <= 640) return 1
  if (w <= 900) return 2
  return 3
}

export function OfferCarousel({ villas }: Props) {
  const navigate = useLocalizedNavigate()
  const { t } = useT()
  const shellRef = useRef<HTMLDivElement>(null)
  const scrollerRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  })
  const suppressClickRef = useRef(false)
  const [page, setPage] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [perPage, setPerPage] = useState(3)
  const [cardW, setCardW] = useState(0)
  const pages = Math.max(1, villas.length - perPage + 1)

  useLayoutEffect(() => {
    const shell = shellRef.current
    const scroller = scrollerRef.current
    if (!shell || !scroller) return

    function layout() {
      const node = scrollerRef.current
      if (!node) return

      const count = cardsPerView()
      setPerPage(count)

      const width = node.clientWidth
      const nextCardW = Math.floor((width - GAP * (count - 1)) / count)
      setCardW(nextCardW)
      node.scrollLeft = 0
      setPage(0)
    }

    layout()
    const ro = new ResizeObserver(layout)
    ro.observe(shell)
    window.addEventListener('resize', layout)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', layout)
    }
  }, [])

  useEffect(() => {
    const el = scrollerRef.current
    if (!el || !cardW) return

    function onScroll() {
      const node = scrollerRef.current
      if (!node || !cardW) return
      const step = cardW + GAP
      const next = Math.round(node.scrollLeft / step)
      setPage(Math.max(0, Math.min(pages - 1, next)))
    }

    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [pages, cardW])

  function scrollToPage(index: number) {
    const el = scrollerRef.current
    if (!el || !cardW) return
    el.scrollTo({ left: index * (cardW + GAP), behavior: 'smooth' })
  }

  function onPointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return
    const el = scrollerRef.current
    if (!el) return
    suppressClickRef.current = false
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    }
  }

  function onPointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current
    const el = scrollerRef.current
    if (!drag.active || !el) return
    const dx = e.clientX - drag.startX
    if (Math.abs(dx) <= DRAG_THRESHOLD) return

    if (!drag.moved) {
      drag.moved = true
      suppressClickRef.current = true
      setDragging(true)
      try {
        el.setPointerCapture(e.pointerId)
      } catch {
        /* ignore */
      }
    }
    el.scrollLeft = drag.scrollLeft - dx
  }

  function endDrag(_e: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current
    if (!drag.active) return
    const didDrag = drag.moved
    drag.active = false
    setDragging(false)

    const el = scrollerRef.current
    if (didDrag && el) {
      try {
        el.releasePointerCapture(drag.pointerId)
      } catch {
        /* ignore */
      }
      if (cardW) {
        const step = cardW + GAP
        const index = Math.round(el.scrollLeft / step)
        const clamped = Math.max(0, Math.min(pages - 1, index))
        el.scrollTo({ left: clamped * step, behavior: 'smooth' })
      }
    }
  }

  function openVilla(slug: string) {
    if (suppressClickRef.current || dragRef.current.moved) return
    navigate(`/villas/${slug}`)
  }

  return (
    <>
      <div
        className="offer-shell"
        ref={shellRef}
        style={{ ['--offer-side-pad' as string]: `${SIDE_PAD}px` }}
      >
        <div
          className={`offer-carousel${dragging ? ' is-dragging' : ''}`}
          ref={scrollerRef}
          data-lenis-prevent
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <div className="offer-track" style={{ gap: GAP }}>
            {villas.map((villa) => (
              <article
                className="offer-card"
                key={villa.slug}
                role="link"
                tabIndex={0}
                aria-label={t(villa.name)}
                draggable={false}
                style={
                  cardW
                    ? { width: cardW, flexBasis: cardW, minWidth: cardW, maxWidth: cardW }
                    : undefined
                }
                onClick={() => openVilla(villa.slug)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    openVilla(villa.slug)
                  }
                }}
              >
                <SiteImage
                  src={villa.image}
                  altHint={t(villa.name)}
                  sizes="(max-width: 640px) 90vw, 45vw"
                  draggable={false}
                  className={
                    (
                      {
                        'honeymoon-oceanfront-villa-with-private-pool': 'focus-oceanfront',
                        'honeymoon-ocean-view-villa-with-private-pool': 'focus-deluxe',
                        'deluxe-ocean-view-villa-with-private-pool': 'focus-superior',
                        'family-ocean-view-villa-with-private-pool': 'focus-superior-family',
                      } as Record<string, string>
                    )[villa.slug]
                  }
                />
                <div className="offer-card-body">
                  <h3>
                    <CardLink to={`/villas/${villa.slug}`}>{keepThaiWords(t(villa.name))}</CardLink>
                  </h3>
                  <p className="offer-card-meta">
                    {t(villa.size)} • {t(villa.type)}
                  </p>
                  <p>{t(villa.summary)}</p>
                  <span className="offer-arrow" aria-hidden="true">
                    <svg viewBox="0 0 32 12" fill="none" stroke="currentColor" strokeWidth="1.4">
                      <path d="M0 6h30M24 1l6 5-6 5" />
                    </svg>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <div className="offer-controls">
        <div className="offer-dots" role="tablist" aria-label={t('Accommodation slides')}>
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-label={t('Show villas starting at {n}', { n: i + 1 })}
              aria-selected={i === page}
              className={`offer-dot${i === page ? ' active' : ''}`}
              onClick={() => scrollToPage(i)}
            />
          ))}
        </div>
        <Link className="offer-more" to="/villas">
          {t('Explore More')}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </>
  )
}
