import type { ReactNode } from 'react'
import { keepThaiWords } from '../i18n/thaiNoBreak'
import { WaveLine } from './WaveLine'

type Props = {
  children: ReactNode
  className?: string
  align?: 'left' | 'center'
  as?: 'h1' | 'h2' | 'h3'
  /** Small label shown beside the wave line */
  waveLabel?: string
}

export function SectionHeading({
  children,
  className = '',
  align = 'left',
  as: Tag = 'h2',
  waveLabel,
}: Props) {
  return (
    <Tag className={`section-heading section-heading-${align} ${className}`.trim()}>
      <span className={`section-heading-wave-row${waveLabel ? ' has-label' : ''}`}>
        <WaveLine />
        {waveLabel ? <span className="section-heading-wave-label">{waveLabel}</span> : null}
      </span>
      {typeof children === 'string' ? <span>{keepThaiWords(children)}</span> : children}
    </Tag>
  )
}
