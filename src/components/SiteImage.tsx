import { forwardRef, useEffect, useLayoutEffect, useRef, type ImgHTMLAttributes } from 'react'
import variants from '../data/image-variants.json'
import imageSize from '../data/image-size.json'
import { useImageAlt } from '../i18n/useImageAlt'

type Props = ImgHTMLAttributes<HTMLImageElement> & {
  src: string
  /** Optional hint used only when a new file has no catalog entry yet */
  altHint?: string
  /** Above-the-fold image: load immediately with high priority instead of lazily */
  priority?: boolean
  /** Load immediately without competing with the LCP image */
  eager?: boolean
}

const widthsBySrc = variants as Record<string, number[]>
const sizeBySrc = imageSize as unknown as Record<string, [number, number]>

let priorityReady = false
let deferredScheduled = false
let deferredObserver: IntersectionObserver | null = null
const pendingDeferred = new Set<HTMLImageElement>()

/** Put real sources on one deferred image without changing React props. */
function activateImage(img: HTMLImageElement) {
  const src = img.dataset.lazySrc
  if (!src || img.getAttribute('src')) return
  const source = img.parentElement?.querySelector('source')
  const srcSet = img.dataset.lazySrcset
  const sizes = img.dataset.lazySizes
  if (source?.dataset.lazySrcset) {
    source.srcset = source.dataset.lazySrcset
    if (source.dataset.lazySizes) source.sizes = source.dataset.lazySizes
  }
  if (srcSet) img.srcset = srcSet
  if (sizes) img.sizes = sizes
  img.dataset.lazyReady = '1'
  img.src = src
}

function observeDeferredImage(img: HTMLImageElement) {
  if (!img.dataset.lazySrc || img.dataset.lazyReady === '1') return
  if (!priorityReady) {
    pendingDeferred.add(img)
    return
  }
  if (typeof IntersectionObserver !== 'function') {
    activateImage(img)
    return
  }
  deferredObserver ??= new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target as HTMLImageElement)
      const step = () => {
        const started = performance.now()
        while (visible.length && performance.now() - started < 8) {
          const target = visible.shift()!
          deferredObserver?.unobserve(target)
          activateImage(target)
        }
        if (!visible.length) return
        const idle = window.requestIdleCallback
        if (typeof idle === 'function') idle(step, { timeout: 160 })
        else window.setTimeout(step, 0)
      }
      step()
    },
    { rootMargin: '160px 0px' },
  )
  deferredObserver.observe(img)
}

function startDeferredImages() {
  if (priorityReady) return
  priorityReady = true
  const queued = [
    ...pendingDeferred,
    ...document.querySelectorAll<HTMLImageElement>('img[data-lazy-src]'),
  ]
  pendingDeferred.clear()
  const step = () => {
    const started = performance.now()
    while (queued.length && performance.now() - started < 8) observeDeferredImage(queued.shift()!)
    if (!queued.length) return
    const idle = window.requestIdleCallback
    if (typeof idle === 'function') idle(step, { timeout: 200 })
    else window.setTimeout(step, 0)
  }
  step()
}

function scheduleDeferredStart() {
  if (deferredScheduled) return
  deferredScheduled = true
  const start = () => startDeferredImages()
  window.addEventListener('scroll', start, { once: true, passive: true })
  window.addEventListener('pointerdown', start, { once: true, passive: true })
  window.addEventListener('keydown', start, { once: true })
  // Leave the first load free; photos still arrive if the visitor never scrolls.
  window.setTimeout(start, 10000)
}

function watchPriorityImage() {
  if (priorityReady || typeof document === 'undefined') return
  const img = document.querySelector<HTMLImageElement>('img[fetchpriority="high"]')
  if (!img || (img.complete && img.naturalWidth > 0)) {
    scheduleDeferredStart()
    return
  }
  img.addEventListener('load', scheduleDeferredStart, { once: true })
  img.addEventListener('error', scheduleDeferredStart, { once: true })
  window.setTimeout(scheduleDeferredStart, 3000)
}

/**
 * Hero photos are 3:2 and use object-fit: cover. On a tall screen the crop is driven by
 * height, so the file must be wider than 100vw. 150vh covers a 3:2 photo filling the viewport.
 */
export const HERO_IMAGE_SIZES = '(max-width: 640px) 90vw, (max-width: 1100px) 110vw, max(100vw, 110vh)'
/** Shorter page banners: height is at most ~42svh, so the cover width stays near the viewport. */
export const PAGE_HERO_IMAGE_SIZES = '(max-width: 640px) 90vw, max(100vw, 64vh)'

/** `/images/a/b.webp?v=1` -> `480w`, `960w`... candidates from public/_img plus the original. */
function srcSetFor(src: string): string | undefined {
  const [file, query] = src.split('?')
  const widths = widthsBySrc[file]
  if (!widths?.length) return undefined
  const original = widths[widths.length - 1]
  const suffix = query ? `?${query}` : ''
  return widths
    .slice(0, -1)
    .map((w) => `${file.replace(/^\/images\//, '/_img/').replace(/\.webp$/, `-${w}.webp`)}${suffix} ${w}w`)
    .concat(`${src} ${original}w`)
    .join(', ')
}

/** Same widths as the WebP srcset, using the smaller AVIF copies. */
function avifSrcSetFor(src: string): string | undefined {
  const srcSet = srcSetFor(src)
  if (!srcSet) return undefined
  const avif = srcSet
    .split(', ')
    .filter((part) => part.includes('/_img/'))
    .map((part) => part.replace(/\.webp(?=[\s?]|$)/, '.avif'))
  return avif.length ? avif.join(', ') : undefined
}

export const SiteImage = forwardRef<HTMLImageElement, Props>(function SiteImage(
  { src, altHint, alt: _alt, priority = false, eager = false, sizes = '100vw', ...rest },
  ref,
) {
  const imageAlt = useImageAlt()
  const srcSet = srcSetFor(src)
  const avifSrcSet = avifSrcSetFor(src)
  const size = sizeBySrc[src.split('?')[0]]
  const immediate = priority || eager
  const defer = !immediate
  const innerRef = useRef<HTMLImageElement | null>(null)

  useEffect(() => {
    if (!defer) return
    watchPriorityImage()
    const img = innerRef.current
    if (img) observeDeferredImage(img)
    return () => {
      if (img) {
        pendingDeferred.delete(img)
        deferredObserver?.unobserve(img)
      }
    }
  }, [defer, src])

  // React owns the empty source. After a photo is released, restore it if a later render cleared it.
  useLayoutEffect(() => {
    const img = innerRef.current
    if (!defer || !img || img.dataset.lazyReady !== '1') return
    activateImage(img)
  })

  const image = (
    <img
      ref={(node) => {
        innerRef.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) ref.current = node
      }}
      src={immediate ? src : undefined}
      srcSet={immediate ? srcSet : undefined}
      sizes={immediate && srcSet ? sizes : undefined}
      data-lazy-src={defer ? src : undefined}
      data-lazy-srcset={defer ? srcSet : undefined}
      data-lazy-sizes={defer && srcSet ? sizes : undefined}
      width={size?.[0]}
      height={size?.[1]}
      alt={imageAlt(src, altHint)}
      loading={immediate ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'low'}
      decoding={priority ? undefined : 'async'}
      {...rest}
    />
  )

  if (!avifSrcSet) return image

  return (
    <picture>
      <source
        type="image/avif"
        srcSet={immediate ? avifSrcSet : undefined}
        sizes={immediate ? sizes : undefined}
        data-lazy-srcset={defer ? avifSrcSet : undefined}
        data-lazy-sizes={defer ? sizes : undefined}
      />
      {image}
    </picture>
  )
})
