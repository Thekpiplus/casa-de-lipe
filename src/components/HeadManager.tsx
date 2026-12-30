import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { trackPageView } from '../analytics'
import { LANG_TAG } from '../i18n/paths'
import { absoluteUrl, alternatePaths, findPageMeta, markdownPath, pageJsonLd, shareImagePath } from '../seo'

function upsert(selector: string, create: () => HTMLElement) {
  let el = document.head.querySelector<HTMLElement>(selector)
  if (!el) {
    el = create()
    document.head.appendChild(el)
  }
  return el
}

/** Keeps title, description, canonical, hreflang and JSON-LD in sync during client-side navigation. */
export function HeadManager() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = findPageMeta(pathname)
    const isMissing = meta.path === '/404'
    document.title = meta.title

    upsert('meta[name="description"]', () => {
      const m = document.createElement('meta')
      m.setAttribute('name', 'description')
      return m
    }).setAttribute('content', meta.description)

    const shared: Record<string, string> = {
      'og:title': meta.title,
      'og:description': meta.description,
      'og:image': absoluteUrl(shareImagePath(meta)),
    }
    for (const [property, content] of Object.entries(shared)) {
      document.head.querySelector(`meta[property="${property}"]`)?.setAttribute('content', content)
    }

    const canonical = document.head.querySelector('link[rel="canonical"]')
    const alternate = document.head.querySelector('link[rel="alternate"][type="text/markdown"]')
    document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((l) => l.remove())
    if (isMissing) {
      canonical?.remove()
      alternate?.remove()
    } else {
      upsert('link[rel="canonical"]', () => {
        const l = document.createElement('link')
        l.rel = 'canonical'
        return l
      }).setAttribute('href', absoluteUrl(meta.path))
      upsert('link[rel="alternate"][type="text/markdown"]', () => {
        const l = document.createElement('link')
        l.rel = 'alternate'
        l.type = 'text/markdown'
        return l
      }).setAttribute('href', markdownPath(meta.path))
      const alts = alternatePaths(meta.basePath)
      for (const { lang, path } of [...alts, { lang: 'x-default' as const, path: alts[0].path }]) {
        const l = document.createElement('link')
        l.rel = 'alternate'
        l.hreflang = lang === 'x-default' ? lang : LANG_TAG[lang]
        l.href = absoluteUrl(path)
        document.head.appendChild(l)
      }
    }

    upsert('script[type="application/ld+json"]', () => {
      const s = document.createElement('script')
      s.type = 'application/ld+json'
      return s
    }).textContent = JSON.stringify(pageJsonLd(meta))

    trackPageView()
  }, [pathname])

  return null
}
