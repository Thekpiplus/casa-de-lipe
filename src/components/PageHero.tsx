import { useEffect, useMemo, useState } from 'react'
import { useAfterPriorityImage } from '../hooks/useAfterPriorityImage'
import { useSlideSwipe } from '../hooks/useSlideSwipe'
import { keepThaiWords } from '../i18n/thaiNoBreak'
import { useT } from '../i18n/useT'
import { HERO_IMAGE_SIZES, PAGE_HERO_IMAGE_SIZES, SiteImage } from './SiteImage'
import { WaveLine } from './WaveLine'

const SLIDE_INTERVAL_MS = 7800

type Props = {
  title: string
  image: string
  /** When provided (2+), header crossfades like the homepage hero */
  images?: string[]
  /** Optional per-slide titles; falls back to `title` */
  slideTitles?: string[]
  kicker?: string
  subtitle?: string
  imageClassName?: string
  /** Tall hero closer to homepage height */
  fullHeight?: boolean
}

export default function PageHero({
  title,
  image,
  images,
  slideTitles,
  kicker,
  subtitle,
  imageClassName,
  fullHeight,
}: Props) {
  const slides = useMemo(() => {
    const list = images?.filter(Boolean) ?? []
    if (list.length >= 2) return list
    return [image]
  }, [image, images])

  const { t } = useT()
  const [index, setIndex] = useState(0)
  const [dragging, setDragging] = useState(false)
  const slidesReady = useAfterPriorityImage('.page-hero-slides-layer img.page-hero-still')
  const [heroTouched, setHeroTouched] = useState(false)
  const slidesMounted = slidesReady || heroTouched
  const sliding = slides.length > 1
  const imageSizes = fullHeight ? HERO_IMAGE_SIZES : PAGE_HERO_IMAGE_SIZES
  const activeTitle = slideTitles?.[index]?.trim() || title
  const subtitleText = subtitle ? t(subtitle) : subtitle

  const { bindIndex, swipeHandlers } = useSlideSwipe({
    enabled: sliding,
    length: slides.length,
    onChange: setIndex,
    onDragStateChange: setDragging,
  })
  bindIndex(index)

  useEffect(() => {
    setIndex(0)
  }, [slides])

  useEffect(() => {
    if (!sliding || dragging || !slidesMounted) return
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length)
    }, SLIDE_INTERVAL_MS)
    return () => window.clearInterval(id)
  }, [sliding, slides.length, index, dragging, slidesMounted])

  return (
    <section
      className={`page-hero${fullHeight ? ' page-hero-full' : ''}${sliding ? ' page-hero-slides' : ''}${dragging ? ' is-swiping' : ''}`}
      {...(sliding ? swipeHandlers : {})}
      onPointerDown={(event) => {
        setHeroTouched(true)
        swipeHandlers.onPointerDown?.(event)
      }}
    >
      {sliding ? (
        <div className="page-hero-slides-layer">
          {slides.map((src, i) =>
            i === 0 ||
            (slidesMounted &&
              (i === index || i === (index + 1) % slides.length || i === (index - 1 + slides.length) % slides.length)) ? (
              <SiteImage
                key={src}
                className={`page-hero-still${imageClassName ? ` ${imageClassName}` : ''}${i === index ? ' is-active' : ''}`}
                src={src}
                altHint={slideTitles?.[i] || title}
                priority={i === 0}
                sizes={imageSizes}
                draggable={false}
              />
            ) : null,
          )}
        </div>
      ) : (
        <SiteImage className={imageClassName} src={image} altHint={title} priority sizes={imageSizes} />
      )}
      <div className="page-hero-copy">
        {slideTitles?.length ? (
          <>
            <h1 className="eyebrow page-hero-kicker">{title}</h1>
            <p key={activeTitle} className="page-hero-title page-hero-title-swap">
              {keepThaiWords(activeTitle)}
            </p>
          </>
        ) : (
          <>
            {kicker ? <p className="eyebrow page-hero-kicker">{kicker}</p> : null}
            <h1 className="page-hero-title">{keepThaiWords(title)}</h1>
          </>
        )}
        {subtitleText ? (
          <p className="page-hero-subtitle">
            <WaveLine className="page-hero-wave" />
            <span>{subtitleText}</span>
          </p>
        ) : null}
      </div>
      {sliding ? (
        <div className="page-hero-dots" role="tablist" aria-label={t('Header slides')}>
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-label={t('Go to slide {n}', { n: i + 1 })}
              aria-selected={i === index}
              className={`hero-dot${i === index ? ' is-active' : ''}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      ) : null}
    </section>
  )
}
