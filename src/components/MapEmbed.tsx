import { useState } from 'react'
import { useT } from '../i18n/useT'

type Props = {
  title: string
  src: string
  className?: string
}

/** Google Maps stays unloaded until a visitor asks for it, so the embed does not compete with the page. */
export function MapEmbed({ title, src, className }: Props) {
  const { t } = useT()
  const [shown, setShown] = useState(false)

  if (shown) {
    return (
      <iframe
        className={className}
        title={title}
        src={src}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    )
  }

  return (
    <button type="button" className={`${className ?? ''} map-embed-launch`.trim()} onClick={() => setShown(true)}>
      {t('Show map')}
    </button>
  )
}
