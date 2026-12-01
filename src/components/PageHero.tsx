import { useEffect, useMemo, useState } from 'react'
import { WaveLine } from './WaveLine'

const SLIDE_INTERVAL_MS = 7800

type Props = {
  title: string
  image: string
  /** When provided (2+), header crossfades like the homepage hero */
  images?: string[]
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

  const [index, setIndex] = useState(0)
  const sliding = slides.length > 1

  useEffect(() => {
    setIndex(0)
  }, [slides])

  useEffect(() => {
    if (!sliding) return
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length)
    }, SLIDE_INTERVAL_MS)
    return () => window.clearInterval(id)
  }, [sliding, slides.length, index])

  return (
    <section className={`page-hero${fullHeight ? ' page-hero-full' : ''}${sliding ? ' page-hero-slides' : ''}`}>
      {sliding ? (
        <div className="page-hero-slides-layer" aria-hidden="true">
          {slides.map((src, i) => (
            <img
              key={src}
              className={`page-hero-still${imageClassName ? ` ${imageClassName}` : ''}${i === index ? ' is-active' : ''}`}
              src={src}
              alt=""
            />
          ))}
        </div>
      ) : (
        <img className={imageClassName} src={image} alt={title} />
      )}
      <div className="page-hero-copy">
        {kicker ? <p className="eyebrow page-hero-kicker">{kicker}</p> : null}
        <h1>{title}</h1>
        {subtitle ? (
          <p className="page-hero-subtitle">
            <WaveLine className="page-hero-wave" />
            <span>{subtitle}</span>
          </p>
        ) : null}
      </div>
      {sliding ? (
        <div className="page-hero-dots" role="tablist" aria-label="Header slides">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-label={`Go to slide ${i + 1}`}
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
