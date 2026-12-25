import type { Plugin } from 'vite'

export function i18nSplitPlugin(): Plugin
export function buildDictionary(lang: 'en' | 'th' | 'zh'): Promise<{ text: Record<string, string>; alts: Record<string, string> }>
