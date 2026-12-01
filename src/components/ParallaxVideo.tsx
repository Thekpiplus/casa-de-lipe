import { useEffect, useRef, type ReactNode } from 'react'

type Props = {
  src: string
  alt?: string
  children?: ReactNode
}

/** Full-bleed image band with subtle scroll parallax and optional overlay. */
export function ParallaxVideo({ src, alt = '', children }: Props) {
  const sectionRef = useRef<HTMLElement>(null)
  const mediaRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const media = mediaRef.current
    if (!section || !media) return

    let frame = 0

    const update = () => {
      frame = 0
      const rect = section.getBoundingClientRect()
      const viewH = window.innerHeight || 1
      const progress = (viewH - rect.top) / (viewH + rect.height)
      const clamped = Math.min(1, Math.max(0, progress))
      const shift = (clamped - 0.5) * 14
      media.style.transform = `translate3d(-50%, calc(-50% + ${shift}%), 0)`
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section className={`parallax-video${children ? ' has-overlay' : ''}`} ref={sectionRef}>
      <img
        ref={mediaRef}
        className="parallax-video-media focus-parallax-kayak"
        src={src}
        alt={alt}
        draggable={false}
        aria-hidden={alt ? undefined : true}
      />
      {children ? <div className="parallax-video-overlay">{children}</div> : null}
    </section>
  )
}
