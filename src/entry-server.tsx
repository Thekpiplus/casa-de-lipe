import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router-dom'
import thai from 'virtual:casa-i18n/th'
import chinese from 'virtual:casa-i18n/zh'
import { diningVenues, experiences, faqs, gallery, villas, weddings } from './data/catalog'
import { bookingUrl, site } from './data/site'
import { registerDictionary } from './i18n/dictionaries'
import { routes } from './routes'
import { allPages } from './seo'

registerDictionary('th', thai)
registerDictionary('zh', chinese)

export const pages = allPages()

export {
  absoluteUrl,
  findPageMeta,
  markdownPath,
  notFoundMeta,
  pageJsonLd,
  SHARE_IMAGE,
  shareImagePath,
  shareSource,
  SITE_URL,
} from './seo'
export { LANG_TAG, OG_LOCALE } from './i18n/paths'
export { missingTranslations } from './i18n/translate'
export { getImageAlt } from './i18n/imageAlt'
export { gallery, site }

const handler = createStaticHandler(routes)

export async function render(pathname: string) {
  const context = await handler.query(new Request(`https://casadelipe.com${pathname}`))
  if (context instanceof Response) throw new Error(`Route ${pathname} redirected`)
  const router = createStaticRouter(handler.dataRoutes, context)
  return renderToString(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>,
  )
}

/** Plain data snapshot for the MCP endpoint and agents. */
export const siteData = {
  site: {
    name: 'Casa De Lipe Pool Villa',
    tagline: site.tagline,
    telephone: site.phone,
    email: site.email,
    address: site.address,
    map: site.maps,
    checkIn: site.checkIn,
    checkOut: site.checkOut,
    social: site.social,
    website: 'https://casadelipe.com',
    booking: { ...site.booking, url: bookingUrl() },
  },
  villas: villas.map(({ gallery: _g, photos: _p, image: _i, ...v }) => ({ ...v, url: `https://casadelipe.com/villas/${v.slug}` })),
  dining: diningVenues.map(({ gallery: _g, photos: _p, image: _i, ...d }) => ({ ...d, url: `https://casadelipe.com/dining/${d.slug}` })),
  experiences: experiences.map(({ gallery: _g, image: _i, ...e }) => ({ ...e, url: `https://casadelipe.com/experiences/${e.slug}` })),
  weddings: weddings.map(({ image: _i, ...w }) => ({ ...w, url: `https://casadelipe.com/events/${w.slug}` })),
  faqs,
}
