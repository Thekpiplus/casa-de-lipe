export type Lang = 'en' | 'th' | 'zh'

export const LANGS: Lang[] = ['en', 'th', 'zh']

/** URL prefix per language; English stays at the root so existing URLs keep their ranking. */
export const LANG_PREFIX: Record<Lang, string> = { en: '', th: '/th', zh: '/zh' }

/** BCP 47 codes for <html lang>, hreflang and JSON-LD inLanguage. */
export const LANG_TAG: Record<Lang, string> = { en: 'en', th: 'th', zh: 'zh-Hans' }

export const OG_LOCALE: Record<Lang, string> = { en: 'en_US', th: 'th_TH', zh: 'zh_CN' }

export function langFromPath(pathname: string): Lang {
  const m = pathname.match(/^\/(th|zh)(?=\/|$)/)
  return (m?.[1] as Lang | undefined) ?? 'en'
}

/** '/th/villas' -> '/villas', '/zh' -> '/' */
export function stripLang(pathname: string): string {
  const rest = pathname.replace(/^\/(th|zh)(?=\/|$)/, '')
  return rest === '' ? '/' : rest
}

/** '/villas?x=1#y' + 'th' -> '/th/villas?x=1#y'. External and relative links pass through. */
export function localizePath(to: string, lang: Lang): string {
  if (!to.startsWith('/') || to.startsWith('//')) return to
  const prefix = LANG_PREFIX[lang]
  const base = stripLang(to.replace(/[?#].*$/, ''))
  const tail = to.slice(to.replace(/[?#].*$/, '').length)
  if (!prefix) return base + tail
  return (base === '/' ? prefix : prefix + base) + tail
}
