import { forwardRef, type ImgHTMLAttributes } from 'react'
import variants from '../data/image-variants.json'
import imageSize from '../data/image-size.json'
import { useImageAlt } from '../i18n/useImageAlt'

type Props = ImgHTMLAttributes<HTMLImageElement> & {
  src: string
  /** Optional hint used only when a new file has no catalog entry yet */
  altHint?: string
  /** Above-the-fold image: load immediately with high priority instead of lazily */
  priority?: boolean
}

const widthsBySrc = variants as Record<string, number[]>
const sizeBySrc = imageSize as unknown as Record<string, [number, number]>

/**
 * Hero photos are 3:2 and use object-fit: cover. On a tall screen the crop is driven by
 * height, so the file must be wider than 100vw. 150vh covers a 3:2 photo filling the viewport.
 */
export const HERO_IMAGE_SIZES = 'max(100vw, 110vh)'
/** Shorter page banners: height is at most ~42svh, so the cover width stays near the viewport. */
export const PAGE_HERO_IMAGE_SIZES = 'max(100vw, 64vh)'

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

export const SiteImage = forwardRef<HTMLImageElement, Props>(function SiteImage(
  { src, altHint, alt: _alt, priority = false, sizes = '100vw', ...rest },
  ref,
) {
  const imageAlt = useImageAlt()
  const srcSet = srcSetFor(src)
  const size = sizeBySrc[src.split('?')[0]]
  return (
    <img
      ref={ref}
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      width={size?.[0]}
      height={size?.[1]}
      alt={imageAlt(src, altHint)}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding={priority ? undefined : 'async'}
      {...rest}
    />
  )
})
