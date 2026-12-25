import type { Lang } from './paths'
import { translations } from './translations'

type Vars = Record<string, string | number>

const missing: Record<'th' | 'zh', Set<string>> = { th: new Set(), zh: new Set() }

/**
 * Looks up the Thai or Chinese version of an English string. Placeholders like `{phone}` are
 * filled after lookup, so the dictionary key keeps the placeholder. A key with no entry falls
 * back to English and is recorded for the prerender report; an entry may omit one language on
 * purpose (for example a Latin brand name) and then stays English silently.
 */
export function translate(text: string, lang: Lang, vars?: Vars): string {
  let out = text
  if (lang !== 'en' && text) {
    const entry = translations[text]
    if (!entry) missing[lang].add(text)
    else out = entry[lang] ?? text
  }
  if (vars) out = out.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m))
  return out
}

export function missingTranslations() {
  return { th: [...missing.th], zh: [...missing.zh] }
}
