import { useMemo, useState } from 'react'
import PageHero from '../components/PageHero'
import { SiteImage } from '../components/SiteImage'
import { gallery, type GalleryItem } from '../data/site'
import { useT } from '../i18n/useT'

const tabs = ['Overview', 'Resort', 'Villas', 'Dining', 'Walking Street', 'Around Koh Lipe'] as const

export default function GalleryPage() {
  const { t } = useT()
  const [tab, setTab] = useState<(typeof tabs)[number]>('Overview')
  const [active, setActive] = useState<string | null>(null)

  const items: GalleryItem[] = useMemo(
    () => gallery.filter((g) => g.category === tab),
    [tab],
  )

  return (
    <>
      <PageHero
        title={t('The Casa De Lipe Gallery')}
        subtitle="Casa De Lipe Pool Villa"
        image="/images/gallery-hero.webp?v=1"
        fullHeight
      />
      <section className="section gallery-content-section">
        <div className="wrap">
          <div className="tabs gallery-tabs">
            {tabs.map((name) => (
              <button
                key={name}
                className={tab === name ? 'active' : ''}
                type="button"
                onClick={() => setTab(name)}
              >
                {t(name)}
              </button>
            ))}
          </div>

          <div className="gallery-sections" key={tab}>
            <div className="gallery-category gallery-category-enter" id={`gallery-${tab}`}>
              <div className="gallery-category-head">
                <h2>{t(tab)}</h2>
              </div>
              <div className="masonry">
                {items.map((item, i) => (
                  <SiteImage
                    key={item.src}
                    className="gallery-thumb-enter"
                    style={{ animationDelay: `${Math.min(i, 12) * 40}ms` }}
                    src={item.src}
                    sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw"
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
          <button type="button" aria-label={t('Close')} onClick={() => setActive(null)}>
            ×
          </button>
          <SiteImage src={active} />
        </div>
      ) : null}
    </>
  )
}
