import english from 'virtual:casa-i18n/en'
import type { Lang } from './paths'

export type Dictionary = { text: Record<string, string>; alts: Record<string, string> }

const loaded: Partial<Record<Lang, Dictionary>> = { en: english }
const pending: Partial<Record<Lang, Promise<void>>> = {}
const loaders: Record<Exclude<Lang, 'en'>, () => Promise<{ default: Dictionary }>> = {
  th: () => import('virtual:casa-i18n/th'),
  zh: () => import('virtual:casa-i18n/zh'),
}

export function getDictionary(lang: Lang): Dictionary | undefined {
  return loaded[lang]
}

/** The prerenderer registers every language up front so pages render in one pass. */
export function registerDictionary(lang: Lang, dictionary: Dictionary) {
  loaded[lang] = dictionary
}

/** Stable per language, so React's `use()` can suspend on it until the strings arrive. */
export function loadLanguage(lang: Lang): Promise<void> {
  if (loaded[lang]) return Promise.resolve()
  pending[lang] ??= loaders[lang as Exclude<Lang, 'en'>]().then((m) => {
    loaded[lang] = m.default
  })
  return pending[lang]
}
