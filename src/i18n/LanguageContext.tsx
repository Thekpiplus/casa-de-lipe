import { createContext, useContext, useEffect, type ReactNode } from 'react'
import { LANG_TAG, type Lang } from './paths'

export type { Lang } from './paths'

export const languages: {
  code: Lang
  label: string
  short: string
}[] = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'th', label: 'ไทย', short: 'TH' },
  { code: 'zh', label: '中文', short: '中文' },
]

const LanguageContext = createContext<Lang | null>(null)

/** The language comes from the URL prefix (/th, /zh); Layout passes it in. */
export function LanguageProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = LANG_TAG[lang]
  }, [lang])

  return <LanguageContext.Provider value={lang}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const lang = useContext(LanguageContext)
  if (!lang) throw new Error('useLanguage must be used within LanguageProvider')
  return { lang }
}
