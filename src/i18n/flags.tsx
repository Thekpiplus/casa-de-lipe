import type { Lang } from './LanguageContext'

type FlagProps = { className?: string }

export function FlagEn({ className }: FlagProps) {
  return (
    <svg className={className} viewBox="0 0 60 40" aria-hidden="true">
      <rect width="60" height="40" fill="#012169" />
      <path d="M0 0l60 40M60 0L0 40" stroke="#fff" strokeWidth="8" />
      <path d="M0 0l60 40M60 0L0 40" stroke="#C8102E" strokeWidth="4" />
      <path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="12" />
      <path d="M30 0v40M0 20h60" stroke="#C8102E" strokeWidth="7" />
    </svg>
  )
}

export function FlagTh({ className }: FlagProps) {
  return (
    <svg className={className} viewBox="0 0 60 40" aria-hidden="true">
      <rect width="60" height="40" fill="#A51931" />
      <rect y="6.5" width="60" height="27" fill="#fff" />
      <rect y="13" width="60" height="14" fill="#2D2A4A" />
    </svg>
  )
}

export function FlagZh({ className }: FlagProps) {
  return (
    <svg className={className} viewBox="0 0 60 40" aria-hidden="true">
      <rect width="60" height="40" fill="#DE2910" />
      <g fill="#FFDE00">
        <path d="M12 8.5l1.4 4.2H18l-3.5 2.6 1.3 4.2-3.5-2.5-3.5 2.5 1.3-4.2L7 12.7h4.6z" />
        <path d="M22 5.5l.7 2.1H25l-1.8 1.3.7 2.1-1.8-1.3-1.8 1.3.7-2.1-1.8-1.3h2.3z" />
        <path d="M26 10.5l.7 2.1H29l-1.8 1.3.7 2.1-1.8-1.3-1.8 1.3.7-2.1-1.8-1.3h2.3z" />
        <path d="M26 17l.7 2.1H29l-1.8 1.3.7 2.1-1.8-1.3-1.8 1.3.7-2.1-1.8-1.3h2.3z" />
        <path d="M22 21.5l.7 2.1H25l-1.8 1.3.7 2.1-1.8-1.3-1.8 1.3.7-2.1-1.8-1.3h2.3z" />
      </g>
    </svg>
  )
}

const flags = {
  en: FlagEn,
  th: FlagTh,
  zh: FlagZh,
} as const

export function LangFlag({ code, className = 'lang-flag' }: { code: Lang; className?: string }) {
  const Flag = flags[code]
  return <Flag className={className} />
}
