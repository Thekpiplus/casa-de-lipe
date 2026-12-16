import { useMemo, useState } from 'react'
import PageHero from '../components/PageHero'
import { SiteImage } from '../components/SiteImage'
import { gallery, type GalleryItem } from '../data/site'

const tabs = ['Overview', 'Resort', 'Villas', 'Dining'] as const

export default function GalleryPage() {
  const [tab, setTab] = useState<(typeof tabs)[number]>('Overview')
  const [active, setActive] = useState<string | null>(null)

  const items: GalleryItem[] = useMemo(
    () => gallery.filter((g) => g.category === tab),
    [tab],
  )
  const heading = tab

  return (
    <>
      <PageHero
        title="The Casa De Lipe Gallery"
        subtitle="Casa De Lipe Pool Villa"
        image="/images/gallery-hero.webp?v=1"
        fullHeight
      />
      <section className="section gallery-content-section">
        <div className="wrap">
          <div className="tabs gallery-tabs">
            {tabs.map((t) => (
              <button
                key={t}
                className={tab === t ? 'active' : ''}
                type="button"
                onClick={() => setTab(t)}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="gallery-sections" key={tab}>
            <div className="gallery-category gallery-category-enter" id={`gallery-${tab}`}>
              <div className="gallery-category-head">
                <h2>{heading}</h2>
              </div>
              <div className="masonry">
                {items.map((item, i) => (
                  <SiteImage
                    key={item.src}
                    className="gallery-thumb-enter"
                    style={{ animationDelay: `${Math.min(i, 12) * 40}ms` }}
                    src={item.src}
                    onClick={() => setActive(item.src)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      {active ? (
        <div className="lightbox" onClick={() => setActive(null)} role="presentation">
          <button type="button" aria-label="Close" onClick={() => setActive(null)}>
            ×
          </button>
          <SiteImage src={active} />
        </div>
      ) : null}
    </>
  )
}
