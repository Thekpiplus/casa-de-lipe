import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import type { Experience } from '../data/site'
import { CardLink, useLocalizedNavigate } from '../i18n/LocalLink'
import { keepThaiWords } from '../i18n/thaiNoBreak'
import { useT } from '../i18n/useT'
import { SiteImage } from './SiteImage'

const GAP = 16
const SIDE_PAD = 20
const DRAG_THRESHOLD = 8

type Props = {
  items: Experience[]
}

function cardsPerView() {
  const w = window.innerWidth
  if (w <= 640) return 1
  if (w <= 900) return 2
  return 3
}

function displayName(item: Experience) {
  if (item.slug === 'island-tour-join') return 'Island Hopping'
  if (item.slug === 'island-tour-private') return 'Private Island Tour'
  return item.name
}

export function ExperienceCarousel({ items }: Props) {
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
  const pages = Math.max(1, items.length - perPage + 1)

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

  function openItem(slug: string) {
    if (suppressClickRef.current || dragRef.current.moved) return
    navigate(`/experiences/${slug}`)
  }

  return (
    <>
      <div
        className="offer-shell exp-carousel-shell"
        ref={shellRef}
        style={{ ['--offer-side-pad' as string]: `${SIDE_PAD}px` }}
      >
        <div
          className={`offer-carousel exp-carousel${dragging ? ' is-dragging' : ''}`}
          ref={scrollerRef}
          data-lenis-prevent
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <div className="offer-track" style={{ gap: GAP }}>
            {items.map((item) => (
              <article
                className="exp-card exp-carousel-card"
                key={item.slug}
                role="link"
                tabIndex={0}
                aria-label={t(displayName(item))}
                draggable={false}
                style={
                  cardW
                    ? { width: cardW, flexBasis: cardW, minWidth: cardW, maxWidth: cardW }
                    : undefined
                }
                onClick={() => openItem(item.slug)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    openItem(item.slug)
                  }
                }}
              >
                <SiteImage
                  src={item.image}
                  altHint={t(item.name)}
                  sizes="(max-width: 640px) 90vw, 45vw"
                  draggable={false}
                  className={
                    (
                      {
                        kayaking: 'focus-exp-kayaking',
                        massage: 'focus-exp-massage',
                        'island-tour-join': 'focus-exp-tour-join',
                        'island-tour-private': 'focus-exp-tour-private',
                        'sunset-catamaran': 'focus-exp-catamaran',
                      } as Record<string, string>
                    )[item.slug]
                  }
                />
                <div>
                  <p className="exp-card-kicker">{t(item.kicker)}</p>
                  <h3>
                    <CardLink to={`/experiences/${item.slug}`}>{keepThaiWords(t(displayName(item)))}</CardLink>
                  </h3>
                  <p>{t(item.summary)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <div className="offer-controls">
        <div className="offer-dots" role="tablist" aria-label={t('Experience slides')}>
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-label={t('Show experiences starting at {n}', { n: i + 1 })}
              aria-selected={i === page}
              className={`offer-dot${i === page ? ' active' : ''}`}
              onClick={() => scrollToPage(i)}
            />
          ))}
        </div>
      </div>
    </>
  )
}
