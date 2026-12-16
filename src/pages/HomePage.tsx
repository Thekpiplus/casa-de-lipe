import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ExperienceCarousel } from '../components/ExperienceCarousel'
import { OfferCarousel } from '../components/OfferCarousel'
import { ParallaxVideo } from '../components/ParallaxVideo'
import { SectionHeading } from '../components/SectionHeading'
import { SiteImage } from '../components/SiteImage'
import { WaveLine } from '../components/WaveLine'
import { experiences, homeHighlights, site, testimonials, villas } from '../data/site'
import { useSlideSwipe } from '../hooks/useSlideSwipe'
import { useImageAlt } from '../i18n/useImageAlt'

const HERO_INTERVAL_MS = 7800

export default function HomePage() {
  const [heroIndex, setHeroIndex] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [videoOk, setVideoOk] = useState(Boolean(site.heroVideo))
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
    if (!slideEnabled || dragging) return
    const id = window.setInterval(() => {
      setHeroIndex((i) => (i + 1) % heroSlides.length)
    }, HERO_INTERVAL_MS)
    return () => window.clearInterval(id)
  }, [slideEnabled, heroSlides.length, heroIndex, dragging])

  return (
    <>
      <section className={`hero${dragging ? ' is-swiping' : ''}`} {...(slideEnabled ? swipeHandlers : {})}>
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
            {heroSlides.map((src, i) => (
              <SiteImage
                key={src}
                className={`hero-bg hero-still${i === heroIndex ? ' is-active' : ''}${i === 1 ? ' focus-hero-slide-2' : i >= 1 ? ' hero-focus-down' : ''}`}
                src={src}
                draggable={false}
              />
            ))}
          </div>
        )}
        <div className="hero-copy">
          <h1>{site.name}</h1>
          <p>{site.tagline}</p>
        </div>
        {slideEnabled ? (
          <div className="hero-dots" role="tablist" aria-label="Hero slides">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-label={`Go to slide ${i + 1}`}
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
          <h2 className="intro-title">PRIVATE BEACH · SUNSET VILLAS · ANDAMAN CALM</h2>
          <div className="points">
            <div className="point">
              <SiteImage
                className="point-icon point-icon-img"
                src="/images/icon-private-beach.webp"
                width={72}
                height={72}
              />
              <h3>Private Beach Access</h3>
              <p>
                Step from the residence onto Casa De Lipe’s private west-coast beach. No roads to
                cross — just sand, sea, and the island’s most celebrated sunset outside your door.
              </p>
            </div>
            <div className="point">
              <SiteImage
                className="point-icon point-icon-img"
                src="/images/icon-ten-villas.webp"
                width={72}
                height={72}
              />
              <h3>Ten Pool Villas Only</h3>
              <p>
                Choose from a collection of oceanfront, deluxe, superior, and family pool villas
                designed for couples and families seeking comfort, privacy, and style.
              </p>
            </div>
            <div className="point">
              <SiteImage
                className="point-icon point-icon-img"
                src="/images/icon-heart-tarutao.webp"
                width={72}
                height={72}
              />
              <h3>Heart of Tarutao</h3>
              <p>
                Koh Lipe, the Maldives of Thailand, sits inside Tarutao National Park. Crystal
                Andaman water, island tours, and Walking Street are all within easy reach.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section offers-section">
        <div className="wrap">
          <div className="offers-head">
            <p className="eyebrow">Accommodation</p>
            <SectionHeading align="center">Ocean Pool Villas</SectionHeading>
          </div>
        </div>
        <OfferCarousel villas={villas} />
      </section>

      <ParallaxVideo
        src="/images/parallax-clear-kayak.webp?v=1"
        alt="Clear kayak on the Koh Lipe shore"
      >
        <div className="wrap benefits-on-parallax">
          <div className="benefits-parallax-head">
            <p className="eyebrow">Stay With Us</p>
            <SectionHeading align="center">Book Direct For The Best Experience</SectionHeading>
            <p className="lead">
              Enjoy exclusive benefits and added peace of mind when booking directly through Casa De
              Lipe.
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
              <h3>Best Rate Guarantee</h3>
              <p>The most considered rates when you reserve your villa directly with the residence.</p>
            </div>
            <div>
              <span className="benefit-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="4" y="9" width="16" height="11" rx="1.5" />
                  <path d="M4 12h16M12 9v11" strokeLinecap="round" />
                  <path d="M12 9c0-2.2-1.3-4-3-4S6 6.8 6 9M12 9c0-2.2 1.3-4 3-4s3 1.8 3 4" />
                </svg>
              </span>
              <h3>Exclusive Offers</h3>
              <p>Website-only seasonal packages, romantic dinners, and island experiences.</p>
            </div>
            <div>
              <span className="benefit-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="8" r="3.2" />
                  <path d="M5.5 19.5c1.2-3.2 3.5-4.8 6.5-4.8s5.3 1.6 6.5 4.8" strokeLinecap="round" />
                  <path d="M17.5 6.5l1.5-1.5M19.5 9h2M4.5 9h-2M6.5 6.5L5 5" strokeLinecap="round" />
                </svg>
              </span>
              <h3>Priority Assistance</h3>
              <p>Airport limousines, ferry seats, kayaks, and spa hours arranged by our hosts.</p>
            </div>
          </div>
        </div>
      </ParallaxVideo>

      <section className="section senses-section">
        <div className="wrap">
          <div className="offers-head">
            <p className="eyebrow">The Casa De Lipe Experience</p>
            <SectionHeading align="center">A Curation of Senses</SectionHeading>
          </div>
        </div>
        <ExperienceCarousel items={featured} />
      </section>

      <section className="section reviews-section">
        <div className="wrap">
          <div className="offers-head">
            <p className="eyebrow">Guest Voices</p>
            <SectionHeading align="center">What Our Guests Say</SectionHeading>
          </div>
          <div className="quotes">
            {testimonials.map((t) => (
              <blockquote className="quote" key={t.name}>
                <div className="quote-stars" aria-label={`${t.stars} out of 5 stars`}>
                  {Array.from({ length: t.stars }, (_, i) => (
                    <span key={i} aria-hidden="true">
                      ★
                    </span>
                  ))}
                </div>
                <p className="quote-text">“{t.quote}”</p>
                <cite>
                  {t.name} • {t.source}
                  {t.score ? ` (${t.score})` : ''}
                </cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="section highlights-section">
        <div className="wrap">
          <div className="offers-head">
            <p className="eyebrow">At the Edge of Everything</p>
            <SectionHeading align="center">
              Experience the best of Koh Lipe from the sunset shore.
            </SectionHeading>
          </div>
          <div className="highlight-grid">
            {homeHighlights.map((item) => (
              <Link className="highlight-card" to={item.to} key={item.title}>
                <div className="highlight-card-media">
                  <SiteImage
                    src={item.image}
                    altHint={item.title}
                    className={'focus' in item ? item.focus : undefined}
                  />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
