import { createContext, use, useContext, useEffect, type ReactNode } from 'react'
import { getDictionary, loadLanguage } from './dictionaries'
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
  // Router navigations run in a transition, so switching language keeps the current page
  // on screen until the new language's strings have loaded.
  if (!getDictionary(lang)) use(loadLanguage(lang))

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
