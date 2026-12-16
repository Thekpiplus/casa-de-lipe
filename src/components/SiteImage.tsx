import { forwardRef, type ImgHTMLAttributes } from 'react'
import { useImageAlt } from '../i18n/useImageAlt'

type Props = ImgHTMLAttributes<HTMLImageElement> & {
  src: string
  /** Optional hint used only when a new file has no catalog entry yet */
  altHint?: string
}

export const SiteImage = forwardRef<HTMLImageElement, Props>(function SiteImage(
  { src, altHint, alt: _alt, ...rest },
  ref,
) {
  const imageAlt = useImageAlt()
  return <img ref={ref} src={src} alt={imageAlt(src, altHint)} {...rest} />
})
