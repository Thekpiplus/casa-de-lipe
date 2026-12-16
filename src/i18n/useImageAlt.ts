import { useCallback } from 'react'
import { getImageAlt } from './imageAlt'
import { useLanguage } from './LanguageContext'

export function useImageAlt() {
  const { lang } = useLanguage()
  return useCallback((src: string | undefined, hint?: string) => getImageAlt(src, lang, hint), [lang])
}
