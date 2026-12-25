import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { absoluteUrl, findPageMeta, markdownPath, pageJsonLd } from '../seo'

function upsert(selector: string, create: () => HTMLElement) {
  let el = document.head.querySelector<HTMLElement>(selector)
  if (!el) {
    el = create()
    document.head.appendChild(el)
  }
  return el
}

/** Keeps title, description, canonical and JSON-LD in sync during client-side navigation. */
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

    const canonical = document.head.querySelector('link[rel="canonical"]')
    const alternate = document.head.querySelector('link[rel="alternate"][type="text/markdown"]')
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
    }

    upsert('script[type="application/ld+json"]', () => {
      const s = document.createElement('script')
      s.type = 'application/ld+json'
      return s
    }).textContent = JSON.stringify(pageJsonLd(meta))
  }, [pathname])

  return null
}
