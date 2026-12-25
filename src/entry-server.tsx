import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router-dom'
import { diningVenues, experiences, faqs, site, villas, weddings, bookingUrl } from './data/site'
import { LanguageProvider } from './i18n/LanguageContext'
import { routes } from './routes'

export { absoluteUrl, findPageMeta, markdownPath, notFoundMeta, pageJsonLd, pages, SITE_URL } from './seo'

const handler = createStaticHandler(routes)

export async function render(pathname: string) {
  const context = await handler.query(new Request(`https://casadelipe.com${pathname}`))
  if (context instanceof Response) throw new Error(`Route ${pathname} redirected`)
  const router = createStaticRouter(handler.dataRoutes, context)
  return renderToString(
    <StrictMode>
      <LanguageProvider>
        <StaticRouterProvider router={router} context={context} hydrate={false} />
      </LanguageProvider>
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
