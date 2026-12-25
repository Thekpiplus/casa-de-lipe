/**
 * Serves `virtual:casa-i18n/<lang>`: only that language's strings from src/i18n/translations.ts
 * and image alts from src/i18n/imageAlts*.json, so a visitor downloads one language, not three.
 *
 *   text: English key -> translated text (or the English itself when an entry leaves the
 *         language out on purpose, e.g. a brand name; a missing key means "not translated yet")
 *   alts: image file name -> alt text
 */
import fs from 'node:fs'
import path from 'node:path'
import { transformWithOxc } from 'vite'

const PREFIX = 'virtual:casa-i18n/'
const LANGS = ['en', 'th', 'zh']
const TRANSLATIONS = path.resolve('src/i18n/translations.ts')
const ALT_FILES = ['src/i18n/imageAlts.json', 'src/i18n/imageAlts.generated.json'].map((f) => path.resolve(f))

async function loadTranslations() {
  const source = fs.readFileSync(TRANSLATIONS, 'utf8')
  const { code } = await transformWithOxc(source, TRANSLATIONS, { lang: 'ts' })
  const mod = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`)
  return mod.translations
}

export async function buildDictionary(lang) {
  const text = {}
  if (lang !== 'en') {
    for (const [key, entry] of Object.entries(await loadTranslations())) text[key] = entry[lang] ?? key
  }
  const alts = {}
  for (const file of ALT_FILES.slice().reverse()) {
    const catalog = JSON.parse(fs.readFileSync(file, 'utf8'))
    for (const [name, entry] of Object.entries(catalog)) if (entry?.[lang]) alts[name] = entry[lang]
  }
  return { text, alts }
}

export function i18nSplitPlugin() {
  return {
    name: 'casa-i18n-split',
    resolveId(id) {
      if (id.startsWith(PREFIX) && LANGS.includes(id.slice(PREFIX.length))) return `\0${id}`
    },
    async load(id) {
      if (!id.startsWith(`\0${PREFIX}`)) return
      this.addWatchFile(TRANSLATIONS)
      for (const file of ALT_FILES) this.addWatchFile(file)
      const dict = await buildDictionary(id.slice(PREFIX.length + 1))
      return `export default ${JSON.stringify(dict)}`
    },
    handleHotUpdate({ file, server }) {
      const changed = path.resolve(file)
      if (changed !== TRANSLATIONS && !ALT_FILES.includes(changed)) return
      for (const lang of LANGS) {
        const mod = server.moduleGraph.getModuleById(`\0${PREFIX}${lang}`)
        if (mod) server.moduleGraph.invalidateModule(mod)
      }
      server.ws.send({ type: 'full-reload' })
      return []
    },
  }
}
