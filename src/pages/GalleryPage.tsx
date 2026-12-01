import { useMemo, useState } from 'react'
import PageHero from '../components/PageHero'
import { gallery, IMG, type GalleryItem } from '../data/site'

const categories = ['The Resort', 'Accommodation', 'Dining', 'Guest Experiences'] as const
const tabs = ['Overview', ...categories]
const OVERVIEW_PER_CATEGORY = 3

export default function GalleryPage() {
  const [tab, setTab] = useState('Overview')
  const [active, setActive] = useState<string | null>(null)
  const isOverview = tab === 'Overview'

  const overviewItems = useMemo(
    () =>
      categories.flatMap((category) =>
        gallery.filter((g) => g.category === category).slice(0, OVERVIEW_PER_CATEGORY),
      ),
    [],
  )

  const categoryItems = useMemo(
    () => (isOverview ? [] : gallery.filter((g) => g.category === tab)),
    [isOverview, tab],
  )

  const items: GalleryItem[] = isOverview ? overviewItems : categoryItems
  const heading = isOverview ? 'Overview' : tab

  return (
    <>
      <PageHero
        title="The Casa De Lipe Gallery"
        subtitle="Casa De Lipe Pool Villa"
        image={IMG('2350')}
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
                  <img
                    key={item.src}
                    className="gallery-thumb-enter"
                    style={{ animationDelay: `${Math.min(i, 12) * 40}ms` }}
                    src={item.src}
                    alt={item.alt}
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
          <img src={active} alt="" />
        </div>
      ) : null}
    </>
  )
}
