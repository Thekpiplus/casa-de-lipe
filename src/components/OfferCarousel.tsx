import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { Link } from 'react-router-dom'
import type { Villa } from '../data/site'

const GAP = 16
const SIDE_PAD = 20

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
  const shellRef = useRef<HTMLDivElement>(null)
  const scrollerRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  })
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

      // Full-bleed: 3 cards span the entire viewport width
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

  function nextPage() {
    scrollToPage((page + 1) % pages)
  }

  function onPointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return
    const el = scrollerRef.current
    if (!el) return
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    }
    el.setPointerCapture(e.pointerId)
    setDragging(true)
  }

  function onPointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current
    const el = scrollerRef.current
    if (!drag.active || !el) return
    const dx = e.clientX - drag.startX
    if (Math.abs(dx) > 4) drag.moved = true
    el.scrollLeft = drag.scrollLeft - dx
  }

  function endDrag(_e: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current
    if (!drag.active) return
    drag.active = false
    setDragging(false)
    try {
      scrollerRef.current?.releasePointerCapture(drag.pointerId)
    } catch {
      /* ignore */
    }

    const el = scrollerRef.current
    if (el && cardW) {
      const step = cardW + GAP
      const index = Math.round(el.scrollLeft / step)
      const clamped = Math.max(0, Math.min(pages - 1, index))
      el.scrollTo({ left: clamped * step, behavior: 'smooth' })
    }

    if (drag.moved) {
      const block = (ev: Event) => {
        ev.preventDefault()
        ev.stopPropagation()
      }
      el?.addEventListener('click', block, { capture: true, once: true })
    }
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
              <Link
                className="offer-card"
                key={villa.slug}
                to={`/villas/${villa.slug}`}
                draggable={false}
                style={
                  cardW
                    ? { width: cardW, flexBasis: cardW, minWidth: cardW, maxWidth: cardW }
                    : undefined
                }
              >
                <img
                  src={villa.image}
                  alt={villa.name}
                  draggable={false}
                  className={
                    (
                      {
                        'oceanfront-pool-villa': 'focus-oceanfront',
                        'deluxe-ocean-pool-villa': 'focus-deluxe',
                        'superior-ocean-pool-villa': 'focus-superior',
                        'deluxe-family-ocean-pool-villa': 'focus-deluxe-family',
                        'superior-family-ocean-pool-villa': 'focus-superior-family',
                      } as Record<string, string>
                    )[villa.slug]
                  }
                />
                <div className="offer-card-body">
                  <h3>{villa.name}</h3>
                  <p className="offer-card-meta">
                    {villa.size} • {villa.type}
                  </p>
                  <p>{villa.summary}</p>
                  <span className="offer-arrow" aria-hidden="true">
                    <svg viewBox="0 0 32 12" fill="none" stroke="currentColor" strokeWidth="1.4">
                      <path d="M0 6h30M24 1l6 5-6 5" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="offer-controls">
        <div className="offer-dots" role="tablist" aria-label="Accommodation slides">
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-label={`Show villas starting at ${i + 1}`}
              aria-selected={i === page}
              className={`offer-dot${i === page ? ' active' : ''}`}
              onClick={() => scrollToPage(i)}
            />
          ))}
        </div>
        <button type="button" className="offer-more" onClick={nextPage}>
          Explore More
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </>
  )
}
