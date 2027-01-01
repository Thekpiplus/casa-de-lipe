import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import type Lenis from 'lenis'
import { Lightbox } from '../components/Lightbox'
import PageHero from '../components/PageHero'
import { SiteImage } from '../components/SiteImage'
import { gallery } from '../data/catalog'
import { useImageAlt } from '../i18n/useImageAlt'
import { useT } from '../i18n/useT'

const tabs = ['Overview', 'Resort', 'Villas', 'Dining', 'Walking Street', 'Around Koh Lipe'] as const
type Tab = (typeof tabs)[number]

/** 'Around Koh Lipe' -> 'around-koh-lipe', used in /gallery?category=... links. */
const slugOf = (tab: string) => tab.toLowerCase().replace(/\s+/g, '-')
const tabFrom = (slug: string | null) => tabs.find((name) => slugOf(name) === slug)

export default function GalleryPage() {
  const { t } = useT()
  const imageAlt = useImageAlt()
  const [params, setParams] = useSearchParams()
  const linked = tabFrom(params.get('category'))
  const tab: Tab = linked ?? 'Overview'
  const [active, setActive] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const arrivedLinked = useRef(Boolean(linked))

  const photos = useMemo(() => gallery.filter((g) => g.category === tab).map((g) => g.src), [tab])

  // Visitors sent to one category should land on its photos, below the hero.
  useEffect(() => {
    if (!arrivedLinked.current) return
    const id = window.setTimeout(() => {
      arrivedLinked.current = false
      const el = sectionRef.current
      if (!el) return
      const tabsEl = el.querySelector('.gallery-tabs')
      if (!tabsEl) return
      const stickyTop = parseFloat(getComputedStyle(tabsEl).top) || 0
      const top = tabsEl.getBoundingClientRect().top + window.scrollY - stickyTop
      const lenis = (window as Window & { __lenis?: Lenis }).__lenis
      if (lenis) lenis.scrollTo(top, { immediate: true })
      else window.scrollTo(0, top)
    }, 80)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <>
      <PageHero
        title={t('The Casa De Lipe Gallery')}
        subtitle="Casa De Lipe Pool Villa"
        image="/images/gallery-hero.webp?v=1"
        fullHeight
      />
      <section className="section gallery-content-section" ref={sectionRef}>
        <div className="wrap">
          <div className="tabs gallery-tabs">
            {tabs.map((name) => (
              <button
                key={name}
                className={tab === name ? 'active' : ''}
                type="button"
                aria-pressed={tab === name}
                onClick={() => setParams(name === 'Overview' ? {} : { category: slugOf(name) }, { replace: true })}
              >
                {t(name)}
              </button>
            ))}
          </div>

          <div className="gallery-sections" key={tab}>
            <div className="gallery-category gallery-category-enter" id={`gallery-${slugOf(tab)}`}>
              <div className="gallery-category-head">
                <h2>{t(tab)}</h2>
              </div>
              <div className="masonry">
                {photos.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    className="gallery-thumb gallery-thumb-enter"
                    aria-label={imageAlt(src)}
                    style={{ animationDelay: `${Math.min(i, 12) * 40}ms` }}
                    onClick={() => setActive(i)}
                  >
                    <SiteImage src={src} sizes="(max-width: 640px) 90vw, (max-width: 1100px) 50vw, 33vw" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      {active !== null ? (
        <Lightbox photos={photos} index={active} onChange={setActive} onClose={() => setActive(null)} />
      ) : null}
    </>
  )
}
