import { useEffect, useState } from 'react'
import { ExperienceCarousel } from '../components/ExperienceCarousel'
import { OfferCarousel } from '../components/OfferCarousel'
import { ParallaxVideo } from '../components/ParallaxVideo'
import { ResortTour } from '../components/ResortTour'
import { SectionHeading } from '../components/SectionHeading'
import { HERO_IMAGE_SIZES, SiteImage } from '../components/SiteImage'
import { HighlightGrid } from '../components/HighlightGrid'
import { WaveLine } from '../components/WaveLine'
import { experiences, testimonials, villas } from '../data/catalog'
import { site } from '../data/site'
import { useAfterPriorityImage } from '../hooks/useAfterPriorityImage'
import { useSlideSwipe } from '../hooks/useSlideSwipe'
import { keepThaiWords } from '../i18n/thaiNoBreak'
import { useImageAlt } from '../i18n/useImageAlt'
import { useT } from '../i18n/useT'

const HERO_INTERVAL_MS = 7800

export default function HomePage() {
  const { t } = useT()
  const [heroIndex, setHeroIndex] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [videoOk, setVideoOk] = useState(Boolean(site.heroVideo))
  const slidesReady = useAfterPriorityImage('.hero-slides img.hero-still')
  const [heroTouched, setHeroTouched] = useState(false)
  const slidesMounted = slidesReady || heroTouched
  const imageAlt = useImageAlt()
  const heroSlides = site.heroSlides?.length ? site.heroSlides : [site.hero]
  const featured = experiences.filter((e) =>
    ['kayaking', 'massage', 'island-tour-join', 'island-tour-private', 'sunset-catamaran'].includes(
      e.slug,
    ),
  )
  const slideEnabled = !videoOk && heroSlides.length > 1
  const { bindIndex, swipeHandlers } = useSlideSwipe({
    enabled: slideEnabled,
    length: heroSlides.length,
    onChange: setHeroIndex,
    onDragStateChange: setDragging,
  })
  bindIndex(heroIndex)

  useEffect(() => {
    if (!slideEnabled || dragging || !slidesMounted) return
    const id = window.setInterval(() => {
      setHeroIndex((i) => (i + 1) % heroSlides.length)
    }, HERO_INTERVAL_MS)
    return () => window.clearInterval(id)
  }, [slideEnabled, heroSlides.length, heroIndex, dragging, slidesMounted])

  return (
    <>
      <section
        className={`hero${dragging ? ' is-swiping' : ''}`}
        {...(slideEnabled ? swipeHandlers : {})}
        onPointerDown={(event) => {
          setHeroTouched(true)
          swipeHandlers.onPointerDown?.(event)
        }}
      >
        {videoOk ? (
          <video
            className="hero-bg hero-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={site.hero}
            aria-label={imageAlt(site.hero)}
            onError={() => setVideoOk(false)}
          >
            <source src={site.heroVideo} type="video/mp4" />
          </video>
        ) : (
          <div className="hero-slides">
            {heroSlides.map((src, i) =>
              i === 0 ||
              (slidesMounted &&
                (i === heroIndex ||
                  i === (heroIndex + 1) % heroSlides.length ||
                  i === (heroIndex - 1 + heroSlides.length) % heroSlides.length)) ? (
                <SiteImage
                  key={src}
                  className={`hero-bg hero-still${i === heroIndex ? ' is-active' : ''}${i === 1 ? ' focus-hero-slide-2' : i >= 1 ? ' hero-focus-down' : ''}`}
                  src={src}
                  priority={i === 0}
                  sizes={HERO_IMAGE_SIZES}
                  draggable={false}
                />
              ) : null,
            )}
          </div>
        )}
        <div className="hero-copy">
          <h1>
            <span className="hero-name">{site.name}</span> <span className="hero-tagline">{t(site.tagline)}</span>
          </h1>
        </div>
        {slideEnabled ? (
          <div className="hero-dots" role="tablist" aria-label={t('Hero slides')}>
            {heroSlides.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-label={t('Go to slide {n}', { n: i + 1 })}
                aria-selected={i === heroIndex}
                className={`hero-dot${i === heroIndex ? ' is-active' : ''}`}
                onClick={() => setHeroIndex(i)}
              />
            ))}
          </div>
        ) : null}
      </section>

      <section className="section">
        <div className="wrap intro-block">
          <p className="eyebrow">Casa De Lipe Pool Villa</p>
          <WaveLine className="wave-line-center" />
          <h2 className="intro-title">{t('PRIVATE BEACH · SUNSET VILLAS · ANDAMAN CALM')}</h2>
          <div className="points">
            <div className="point">
              <SiteImage
                className="point-icon point-icon-img"
                src="/images/icon-private-beach.webp?v=2"
                width={72}
                height={72}
              />
              <h3>{t('Private Beach Access')}</h3>
              <p>
                {t(
                  'Step from the residence onto Casa De Lipe’s private west-coast beach. No roads to cross — just sand, sea, and the island’s most celebrated sunset outside your door.',
                )}
              </p>
            </div>
            <div className="point">
              <SiteImage
                className="point-icon point-icon-img"
                src="/images/icon-ten-villas.webp?v=2"
                width={72}
                height={72}
              />
              <h3>{t('Ten Pool Villas Only')}</h3>
              <p>
                {t(
                  'Choose from a collection of honeymoon, deluxe, and family pool villas designed for couples and families seeking comfort, privacy, and style.',
                )}
              </p>
            </div>
            <div className="point">
              <SiteImage
                className="point-icon point-icon-img"
                src="/images/icon-heart-tarutao.webp?v=2"
                width={72}
                height={72}
              />
              <h3>{t('Heart of Tarutao')}</h3>
              <p>
                {t(
                  'Koh Lipe, the Maldives of Thailand, sits inside Tarutao National Park. Crystal Andaman water, island tours, and Walking Street are all within easy reach.',
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      <ResortTour />

      <section className="section offers-section">
        <div className="wrap">
          <div className="offers-head">
            <p className="eyebrow">{t('Accommodation')}</p>
            <SectionHeading align="center">{t('Ocean Pool Villas')}</SectionHeading>
          </div>
        </div>
        <OfferCarousel villas={villas} />
      </section>

      <ParallaxVideo src="/images/parallax-clear-kayak.webp?v=1" alt={t('Clear kayak on the Koh Lipe shore')}>
        <div className="wrap benefits-on-parallax">
          <div className="benefits-parallax-head">
            <p className="eyebrow">{t('Stay With Us')}</p>
            <SectionHeading align="center">{t('Book Direct For The Best Experience')}</SectionHeading>
            <p className="lead">
              {t('Enjoy exclusive benefits and added peace of mind when booking directly through Casa De Lipe.')}
            </p>
          </div>
          <div className="benefit-list benefit-list-row">
            <div>
              <span className="benefit-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 3l2.1 4.3 4.7.7-3.4 3.3.8 4.7L12 13.8 7.8 16l.8-4.7L5.2 8l4.7-.7L12 3z" />
                  <path d="M8 19h8" strokeLinecap="round" />
                </svg>
              </span>
              <h3>{t('Best Rate Guarantee')}</h3>
              <p>{t('The most considered rates when you reserve your villa directly with the residence.')}</p>
            </div>
            <div>
              <span className="benefit-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="4" y="9" width="16" height="11" rx="1.5" />
                  <path d="M4 12h16M12 9v11" strokeLinecap="round" />
                  <path d="M12 9c0-2.2-1.3-4-3-4S6 6.8 6 9M12 9c0-2.2 1.3-4 3-4s3 1.8 3 4" />
                </svg>
              </span>
              <h3>{t('Exclusive Offers')}</h3>
              <p>{t('Website-only seasonal packages, romantic dinners, and island experiences.')}</p>
            </div>
            <div>
              <span className="benefit-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="8" r="3.2" />
                  <path d="M5.5 19.5c1.2-3.2 3.5-4.8 6.5-4.8s5.3 1.6 6.5 4.8" strokeLinecap="round" />
                  <path d="M17.5 6.5l1.5-1.5M19.5 9h2M4.5 9h-2M6.5 6.5L5 5" strokeLinecap="round" />
                </svg>
              </span>
              <h3>{t('Priority Assistance')}</h3>
              <p>{t('Airport limousines, ferry seats, kayaks, and spa hours arranged by our hosts.')}</p>
            </div>
          </div>
        </div>
      </ParallaxVideo>

      <section className="section senses-section">
        <div className="wrap">
          <div className="offers-head">
            <p className="eyebrow">{t('The Casa De Lipe Experience')}</p>
            <SectionHeading align="center">{t('A Curation of Senses')}</SectionHeading>
          </div>
        </div>
        <ExperienceCarousel items={featured} />
      </section>

      <section className="section reviews-section">
        <div className="wrap">
          <div className="offers-head">
            <p className="eyebrow">{t('Guest Voices')}</p>
            <SectionHeading align="center">{t('What Our Guests Say')}</SectionHeading>
          </div>
          <div className="quotes">
            {testimonials.map((item) => (
              <blockquote className="quote" key={item.name}>
                <div className="quote-stars" role="img" aria-label={t('{n} out of 5 stars', { n: item.stars })}>
                  {Array.from({ length: item.stars }, (_, i) => (
                    <span key={i} aria-hidden="true">
                      ★
                    </span>
                  ))}
                </div>
                <p className="quote-text">“{keepThaiWords(t(item.quote))}”</p>
                <cite>
                  {item.name} • {t(item.source)}
                  {item.score ? ` (${item.score})` : ''}
                </cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <HighlightsSection />
    </>
  )
}

export function HighlightsSection() {
  const { t } = useT()
  return (
    <section className="section highlights-section">
      <div className="wrap">
        <div className="offers-head">
          <p className="eyebrow">{t('At the Edge of Everything')}</p>
          <SectionHeading align="center">{t('Experience the best of Koh Lipe from the sunset shore.')}</SectionHeading>
        </div>
        <HighlightGrid />
      </div>
    </section>
  )
}
