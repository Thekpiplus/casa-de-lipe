import { diningVenues, experiences, faqs, villas, weddings } from './data/catalog'
import { bookingUrl, site } from './data/site'
import { LANG_TAG, LANGS, langFromPath, localizePath, type Lang } from './i18n/paths'
import { getDictionary } from './i18n/dictionaries'
import { translate } from './i18n/translate'

export const SITE_URL = 'https://casadelipe.com'

const ORG_ID = `${SITE_URL}/#organization`
const HOTEL_ID = `${SITE_URL}/#hotel`
const WEBSITE_ID = `${SITE_URL}/#website`

type PageType = 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'FAQPage'

export type PageMeta = {
  path: string
  /** Path of the English version; the same page in every language shares it. */
  basePath: string
  lang: Lang
  title: string
  description: string
  /** Photo shown when the page is shared; defaults to the homepage hero. */
  image?: string
  pageType?: PageType
  breadcrumb?: { name: string; path: string }[]
  /** Extra JSON-LD nodes describing the main entity of the page */
  entities?: Record<string, unknown>[]
  priority?: number
}

type BasePage = Omit<PageMeta, 'basePath' | 'lang'>

const brand = 'Casa De Lipe Pool Villa'
const sameAs = [site.social.facebook, site.social.instagram, site.social.line]
const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

/** '7.00 AM – 10.30 AM' -> { opens: '07:00', closes: '10:30' } */
function clockRange(time: string) {
  const match = time.match(/(\d{1,2})\.(\d{2})\s*(AM|PM)\s*[–-]\s*(\d{1,2})\.(\d{2})\s*(AM|PM)/i)
  if (!match) return null
  const to24 = (hour: string, minute: string, meridiem: string) => {
    let h = Number(hour)
    const ap = meridiem.toUpperCase()
    if (ap === 'PM' && h !== 12) h += 12
    if (ap === 'AM' && h === 12) h = 0
    return `${String(h).padStart(2, '0')}:${minute}`
  }
  return { opens: to24(match[1], match[2], match[3]), closes: to24(match[4], match[5], match[6]) }
}

function openingHours(hours: { label: string; time: string }[]) {
  return hours.flatMap((slot) => {
    const range = clockRange(slot.time)
    if (!range) return []
    return [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: WEEK,
        opens: range.opens,
        closes: range.closes,
      },
    ]
  })
}

export const absoluteUrl = (path: string) => `${SITE_URL}${path === '/' ? '/' : path}`
const absoluteImage = (src: string) => `${SITE_URL}${src.split('?')[0]}`

/** Hero photos of the overview pages. Pages not listed share the homepage hero. */
const overviewImages: Record<string, string> = {
  '/villas': site.villasHeaderSlides[0],
  '/dining': '/images/the-deck-2.webp',
  '/experiences': '/images/experiences-header.webp',
  '/events': '/images/events-header.webp',
  '/offers': '/images/offers-header.webp',
  '/gallery': '/images/gallery-hero.webp',
  '/contact': '/images/contact-hero.webp',
}

export const SHARE_IMAGE = { width: 1200, height: 630 }

/** Source photo for a page's link preview. */
export const shareSource = (meta: Pick<PageMeta, 'image'>) => (meta.image ?? site.hero).split('?')[0]

/** 1200x630 JPEG built by scripts/prerender.mjs, since some chat apps ignore WebP previews. */
export function shareImagePath(meta: Pick<PageMeta, 'image'>) {
  const name = shareSource(meta).split('/').pop()!.replace(/\.\w+$/, '')
  return `/og/${name}.jpg`
}

function crumbs(...items: [string, string][]) {
  return [{ name: 'Home', path: '/' }, ...items.map(([name, path]) => ({ name, path }))]
}

/** Hand-written search snippets: titles up to ~60 characters, descriptions up to ~155. */
const snippets: Record<string, Pick<PageMeta, 'title' | 'description'>> = {
  '/villas/honeymoon-oceanfront-villa-with-private-pool': {
    title: 'Honeymoon Oceanfront Pool Villa | Casa De Lipe Koh Lipe',
    description:
      '42 sqm oceanfront villa for two with a private plunge pool, king bed and sunset balcony on the most secluded corner of Casa De Lipe, Koh Lipe.',
  },
  '/villas/honeymoon-ocean-view-villa-with-private-pool': {
    title: 'Honeymoon Ocean View Pool Villa | Casa De Lipe Koh Lipe',
    description:
      '44 sqm ocean-view villa for two near the resort pool, with a private pool, king bed and views across to Adang Island. Book direct at Casa De Lipe.',
  },
  '/villas/deluxe-ocean-view-villa-with-private-pool': {
    title: 'Deluxe Ocean View Pool Villa | Casa De Lipe Koh Lipe',
    description:
      '42 sqm hilltop villa with a private pool, spacious balcony, king or twin beds and ocean views over tropical gardens at Casa De Lipe, Koh Lipe.',
  },
  '/villas/family-ocean-view-villa-with-private-pool': {
    title: 'Family Ocean View Pool Villa for 4 | Casa De Lipe Koh Lipe',
    description:
      "50 sqm family villa for four with two king beds, a private pool and a terrace overlooking the shoreline on Koh Lipe's sunset side.",
  },
  '/dining/the-deck': {
    title: 'The Deck All-Day Dining Restaurant | Casa De Lipe Koh Lipe',
    description:
      "Breakfast, lunch and dinner by the pool at The Deck, Casa De Lipe's all-day restaurant on Koh Lipe, plus private romantic dinners for two.",
  },
  '/dining/the-red-bar': {
    title: 'The Red Bar Sunset Cocktails | Casa De Lipe Koh Lipe',
    description:
      'Beachfront alfresco bar on Koh Lipe for fresh juices, classic cocktails and snacks served to your lounger as the sun sets into the Andaman Sea.',
  },
  '/experiences/kayaking': {
    title: 'Clear Kayaking on Koh Lipe | Casa De Lipe Experiences',
    description:
      "Paddle a clear kayak over Koh Lipe's coral gardens for 60 minutes, straight from Casa De Lipe's private beach. Best in calm morning water.",
  },
  '/experiences/massage': {
    title: 'Thai Massage & Spa Treatments | Casa De Lipe Koh Lipe',
    description:
      'Traditional Thai, oil and foot massage for 60 minutes, on your villa balcony or in the spa at Casa De Lipe, Koh Lipe.',
  },
  '/experiences/island-tour-join': {
    title: 'Koh Lipe Island Hopping Tour (Join Trip) | Casa De Lipe',
    description:
      "5–6 hour snorkelling trip around Koh Lipe's islands with guide, gear and lunch box, departing Casa De Lipe's private beach at 9.30 am.",
  },
  '/experiences/island-tour-private': {
    title: 'Private Island Tour by Longtail Boat | Casa De Lipe',
    description:
      'Your own boat and guide for a 5–6 hour private snorkelling tour around Koh Lipe, with gear and lunch box. Reserve a day ahead with Casa De Lipe.',
  },
  '/experiences/sunset-catamaran': {
    title: 'Sunset Catamaran Cruise, Koh Lipe | Casa De Lipe',
    description:
      'A 2-hour join trip on a luxury catamaran to watch the sunset over the Andaman Sea, with snacks and resort transfer arranged by Casa De Lipe.',
  },
  '/events/romantic-western-wedding': {
    title: 'Romantic Western Beach Wedding, Koh Lipe | Casa De Lipe',
    description:
      "Say \u201cI do\u201d on Koh Lipe's white sand with a beachfront canopy, floral aisle and celebrant by the Andaman Sea. Up to 30 guests at Casa De Lipe.",
  },
  '/events/thai-serenity-wedding': {
    title: 'Thai Serenity Wedding on Koh Lipe | Casa De Lipe',
    description:
      'A traditional Thai wedding with monk blessing, Khan Mak procession and Rod-Nam-Sang water blessing for up to 30 guests at Casa De Lipe, Koh Lipe.',
  },
}

function buildPages(lang: Lang): PageMeta[] {
  const tr = (s: string) => translate(s, lang)
  const url = (path: string) => absoluteUrl(localizePath(path, lang))

  const villaPages: BasePage[] = villas.map((v) => ({
    path: `/villas/${v.slug}`,
    image: v.image,
    title: `${v.name} | ${brand}, Koh Lipe`,
    description: v.summary,
    breadcrumb: crumbs(['Villas', '/villas'], [v.name, `/villas/${v.slug}`]),
    priority: 0.9,
    entities: [
      {
        '@type': 'HotelRoom',
        '@id': `${url(`/villas/${v.slug}`)}#room`,
        name: tr(v.name),
        description: [v.summary, v.description].filter(Boolean).map(tr).join(' '),
        url: url(`/villas/${v.slug}`),
        image: [v.image, ...v.gallery].map(absoluteImage),
        floorSize: { '@type': 'QuantitativeValue', value: parseInt(v.size, 10), unitCode: 'MTK' },
        occupancy: { '@type': 'QuantitativeValue', maxValue: parseInt(v.guests, 10) },
        bed: tr(v.bed),
        amenityFeature: [...v.amenities, ...v.features].map((name) => ({
          '@type': 'LocationFeatureSpecification',
          name: tr(name),
          value: true,
        })),
        containedInPlace: { '@id': HOTEL_ID },
        potentialAction: { '@type': 'ReserveAction', target: bookingUrl() },
      },
    ],
  }))

  const diningPages: BasePage[] = diningVenues.map((d) => ({
    path: `/dining/${d.slug}`,
    image: d.image,
    title: `${d.name} – ${d.kicker} | ${brand}`,
    description: d.summary,
    breadcrumb: crumbs(['Dining', '/dining'], [d.name, `/dining/${d.slug}`]),
    priority: 0.7,
    entities: [
      {
        '@type': d.slug === 'the-red-bar' ? 'BarOrPub' : 'Restaurant',
        '@id': `${url(`/dining/${d.slug}`)}#venue`,
        name: `${d.name} at Casa De Lipe`,
        description: tr(d.description || d.summary),
        url: url(`/dining/${d.slug}`),
        image: absoluteImage(d.image),
        telephone: '+66636495942',
        address: { '@id': `${SITE_URL}/#address` },
        containedInPlace: { '@id': HOTEL_ID },
        servesCuisine: ['Thai', 'International'],
        menu: `${SITE_URL}/CasaDeLipe-Lunch-Dinner-Menu.pdf`,
        ...(d.hours?.length ? { openingHoursSpecification: openingHours(d.hours) } : {}),
      },
    ],
  }))

  const experiencePages: BasePage[] = experiences.map((e) => ({
    path: `/experiences/${e.slug}`,
    image: e.image,
    title: `${e.name} | Koh Lipe Experiences at ${brand}`,
    description: e.summary,
    breadcrumb: crumbs(['Experiences', '/experiences'], [e.name, `/experiences/${e.slug}`]),
    priority: 0.6,
    entities: [
      {
        '@type': e.category === 'sea' ? 'TouristTrip' : 'Service',
        '@id': `${url(`/experiences/${e.slug}`)}#experience`,
        name: tr(e.name),
        description: [...new Set([e.summary, e.description, ...(e.details ?? [])])].map(tr).join(' '),
        url: url(`/experiences/${e.slug}`),
        image: absoluteImage(e.image),
        provider: { '@id': HOTEL_ID },
      },
    ],
  }))

  const weddingPages: BasePage[] = weddings.map((w) => ({
    path: `/events/${w.slug}`,
    image: w.image,
    title: `${w.name} | Koh Lipe Beach Weddings at ${brand}`,
    description: w.summary,
    breadcrumb: crumbs(['Special Events', '/events'], [w.name, `/events/${w.slug}`]),
    priority: 0.6,
    entities: [
      {
        '@type': 'Service',
        '@id': `${url(`/events/${w.slug}`)}#package`,
        serviceType: tr('Wedding package'),
        name: tr(w.name),
        description: tr(w.description),
        url: url(`/events/${w.slug}`),
        image: absoluteImage(w.image),
        provider: { '@id': HOTEL_ID },
        areaServed: 'Koh Lipe, Satun, Thailand',
      },
    ],
  }))

  const basePages: BasePage[] = [
    {
      path: '/',
      title: 'Casa De Lipe | Private Pool Villas on Koh Lipe',
      description:
        'Casa De Lipe is an exclusive 10-villa pool resort on the sunset side of Koh Lipe, Thailand. Private beach, oceanfront villas, and Andaman views of Adang Island.',
      priority: 1,
      entities: [
        {
          '@type': 'ItemList',
          '@id': `${url('/')}#villas`,
          name: tr('Ocean Pool Villas'),
          itemListElement: villas.map((v, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: {
              '@type': 'HotelRoom',
              '@id': `${url(`/villas/${v.slug}`)}#room`,
              name: tr(v.name),
              description: tr(v.summary),
              url: url(`/villas/${v.slug}`),
              image: absoluteImage(v.image),
              floorSize: { '@type': 'QuantitativeValue', value: parseInt(v.size, 10), unitCode: 'MTK' },
              occupancy: { '@type': 'QuantitativeValue', maxValue: parseInt(v.guests, 10) },
              containedInPlace: { '@id': HOTEL_ID },
            },
          })),
        },
        {
          '@type': 'VideoObject',
          '@id': `${url('/')}#tour-video`,
          name: tr('A Day at Casa De Lipe'),
          description: tr(
            'Take a short walk through our resort, from the private beach and pool villas to dinner by the sea as the sun goes down.',
          ),
          thumbnailUrl: absoluteImage(site.tourPoster),
          contentUrl: absoluteImage(site.tourVideo),
          uploadDate: site.tourUploaded,
          duration: site.tourDuration,
          // The narration is Thai on every language version of the page.
          inLanguage: 'th',
          encodingFormat: 'video/mp4',
          width: 720,
          height: 1280,
          ...(site.tourSubtitles[lang]
            ? {
                caption: {
                  '@type': 'MediaObject',
                  contentUrl: absoluteImage(site.tourSubtitles[lang]),
                  encodingFormat: 'text/vtt',
                  inLanguage: LANG_TAG[lang],
                },
              }
            : {}),
          about: { '@id': HOTEL_ID },
          publisher: { '@id': ORG_ID },
        },
      ],
    },
    {
      path: '/villas',
      title: `Ocean Pool Villas | ${brand}, Koh Lipe`,
      description:
        'Four types of private pool villas on the sunset side of Koh Lipe: Honeymoon Oceanfront, Honeymoon Ocean View, Deluxe Ocean View and Family Ocean View villas.',
      pageType: 'CollectionPage',
      breadcrumb: crumbs(['Villas', '/villas']),
      priority: 0.9,
    },
    ...villaPages,
    {
      path: '/dining',
      title: 'Dining at The Deck & The Red Bar | Casa De Lipe Koh Lipe',
      description:
        'All-day dining at The Deck and sunset cocktails at The Red Bar, beachfront on Koh Lipe. Breakfast, lunch, dinner and private romantic dinners.',
      pageType: 'CollectionPage',
      breadcrumb: crumbs(['Dining', '/dining']),
      priority: 0.7,
    },
    ...diningPages,
    {
      path: '/experiences',
      title: 'Koh Lipe Tours, Kayaking & Spa | Casa De Lipe',
      description:
        'Clear kayaking, island hopping tours, private boat trips, sunset catamaran cruises and Thai massage arranged by Casa De Lipe on Koh Lipe.',
      pageType: 'CollectionPage',
      breadcrumb: crumbs(['Experiences', '/experiences']),
      priority: 0.7,
    },
    ...experiencePages,
    {
      path: '/events',
      title: 'Koh Lipe Beach Weddings & Special Events | Casa De Lipe',
      description:
        'Western beachfront weddings and traditional Thai serenity weddings for up to 30 guests at Casa De Lipe, Koh Lipe.',
      pageType: 'CollectionPage',
      breadcrumb: crumbs(['Special Events', '/events']),
      priority: 0.7,
    },
    ...weddingPages,
    {
      path: '/offers',
      title: `Special Offers – Book Direct | ${brand}`,
      description:
        'Website-only seasonal packages, long-stay villa rates and romantic dinners when you book directly with Casa De Lipe, Koh Lipe.',
      breadcrumb: crumbs(['Special Offers', '/offers']),
      priority: 0.6,
    },
    {
      path: '/gallery',
      title: `Photo Gallery | ${brand}, Koh Lipe`,
      description:
        'Photos of Casa De Lipe: pool villas, the private sunset beach, dining at The Deck and The Red Bar, and the resort on Koh Lipe.',
      pageType: 'CollectionPage',
      breadcrumb: crumbs(['Gallery', '/gallery']),
      priority: 0.5,
    },
    {
      path: '/about',
      title: `About Us – Our Story | ${brand}`,
      description:
        'Casa De Lipe is a ten-villa retreat on the sunset side of Lipe Island inside Tarutao National Park, Satun, Thailand. Read our story and how to get here.',
      pageType: 'AboutPage',
      breadcrumb: crumbs(['About Us', '/about']),
      priority: 0.8,
    },
    {
      path: '/location',
      title: 'Location & Getting to Koh Lipe | Casa De Lipe',
      description:
        "Find Casa De Lipe on Koh Lipe's west coast. Travel via Hat Yai or Trang airport, Pakbara Pier and ferry; see distances to Walking Street and beaches.",
      breadcrumb: crumbs(['Location', '/location']),
      priority: 0.7,
    },
    {
      path: '/villas-for-sale',
      title: `Villas For Sale on Koh Lipe | ${brand}`,
      description:
        'Selected Casa De Lipe residences on the sunset side of Lipe Island may be available for purchase. Download the brochure and contact our team.',
      breadcrumb: crumbs(['Villas For Sale', '/villas-for-sale']),
      priority: 0.5,
    },
    {
      path: '/contact',
      title: `Contact & FAQ | ${brand}, Koh Lipe`,
      description:
        'Contact Casa De Lipe on Koh Lipe by phone {phone} or email {email}, and find answers to common questions before you arrive.',
      pageType: 'ContactPage',
      breadcrumb: crumbs(['Contact', '/contact']),
      priority: 0.8,
      entities: [
        {
          '@type': 'FAQPage',
          '@id': `${url('/contact')}#faq`,
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: tr(f.q),
            acceptedAnswer: { '@type': 'Answer', text: tr(f.a) },
          })),
        },
      ],
    },
    {
      path: '/terms',
      title: `Terms & Conditions | ${brand}`,
      description: 'Terms and conditions for reservations and use of the Casa De Lipe Pool Villa website.',
      breadcrumb: crumbs(['Terms & Conditions', '/terms']),
      priority: 0.2,
    },
    {
      path: '/privacy',
      title: `Privacy Policy | ${brand}`,
      description: 'How Casa De Lipe Pool Villa collects and uses personal information through casadelipe.com.',
      breadcrumb: crumbs(['Privacy Policy', '/privacy']),
      priority: 0.2,
    },
  ]

  return basePages.map((p) => {
    const merged = { ...p, ...snippets[p.path] }
    return {
      ...merged,
      path: localizePath(p.path, lang),
      image: merged.image ?? overviewImages[p.path],
      basePath: p.path,
      lang,
      title: tr(merged.title),
      description: translate(merged.description, lang, { phone: site.phone, email: site.email }),
      breadcrumb: merged.breadcrumb?.map((c) => ({ name: tr(c.name), path: localizePath(c.path, lang) })),
    }
  })
}

const pagesCache: Partial<Record<Lang, PageMeta[]>> = {}

/** Built on first use: Thai and Chinese strings load after this module, so nothing is translated at import time. */
export function pagesFor(lang: Lang): PageMeta[] {
  const cached = pagesCache[lang]
  if (cached) return cached
  const built = buildPages(lang)
  if (getDictionary(lang)) pagesCache[lang] = built
  return built
}

/** Every prerendered page in every language. */
export function allPages(): PageMeta[] {
  return LANGS.flatMap(pagesFor)
}

/** Same page in each language, for hreflang links. */
export function alternatePaths(basePath: string) {
  return LANGS.map((l) => ({ lang: l, path: localizePath(basePath, l) }))
}

function notFoundFor(lang: Lang): PageMeta {
  return {
    path: '/404',
    basePath: '/404',
    lang,
    title: translate(`Page Not Found | ${brand}`, lang),
    description: translate('This page does not exist on casadelipe.com.', lang),
  }
}

export const notFoundMeta = notFoundFor('en')

export function findPageMeta(pathname: string): PageMeta {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  const lang = langFromPath(clean)
  return pagesFor(lang).find((p) => p.path === clean) ?? notFoundFor(lang)
}

const contactPoint = {
  '@type': 'ContactPoint',
  contactType: 'reservations',
  telephone: '+66636495942',
  email: site.email,
  availableLanguage: ['English', 'Thai', 'Chinese'],
  areaServed: 'Worldwide',
}

const address = {
  '@type': 'PostalAddress',
  '@id': `${SITE_URL}/#address`,
  streetAddress: '88 M.8 Koh Lipe',
  addressLocality: 'Koh Sarai, Mueang Satun',
  addressRegion: 'Satun',
  postalCode: '91000',
  addressCountry: 'TH',
}

function siteGraph(lang: Lang): Record<string, unknown>[] {
  const description = translate(
    'An exclusive ten-villa pool resort on the sunset (west) side of Koh Lipe inside Tarutao National Park, Thailand, with a private beach and ocean-view pool villas facing Adang Island.',
    lang,
  )
  return [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: brand,
      alternateName: site.name,
      description,
      url: `${SITE_URL}/`,
      logo: { '@type': 'ImageObject', url: absoluteImage(site.logo) },
      image: absoluteImage(site.hero),
      email: site.email,
      telephone: '+66636495942',
      address,
      contactPoint,
      sameAs,
    },
    {
      '@type': ['Hotel', 'Resort'],
      '@id': HOTEL_ID,
      name: brand,
      alternateName: site.name,
      description,
      slogan: translate(site.tagline, lang),
      url: `${SITE_URL}/`,
      logo: absoluteImage(site.logo),
      image: site.heroSlides.map(absoluteImage),
      telephone: '+66636495942',
      email: site.email,
      address,
      geo: {
        '@type': 'GeoCoordinates',
        latitude: site.geo.latitude,
        longitude: site.geo.longitude,
      },
      hasMap: site.maps,
      checkinTime: site.checkIn.from,
      checkoutTime: site.checkOut.until,
      numberOfRooms: 10,
      petsAllowed: false,
      knowsLanguage: ['en', 'th', 'zh'],
      amenityFeature: ['Private beach', 'Private pool villas', 'Restaurant', 'Bar', 'Free WiFi', 'Spa massage', 'Airport transfer'].map(
        (name) => ({ '@type': 'LocationFeatureSpecification', name: translate(name, lang), value: true }),
      ),
      containsPlace: villas.map((v) => ({ '@id': `${absoluteUrl(localizePath(`/villas/${v.slug}`, lang))}#room` })),
      parentOrganization: { '@id': ORG_ID },
      contactPoint,
      sameAs,
      potentialAction: {
        '@type': 'ReserveAction',
        target: { '@type': 'EntryPoint', urlTemplate: bookingUrl(), actionPlatform: 'https://schema.org/DesktopWebPlatform' },
        result: { '@type': 'LodgingReservation', name: 'Villa reservation at Casa De Lipe' },
      },
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      name: brand,
      url: `${SITE_URL}/`,
      inLanguage: LANGS.map((l) => LANG_TAG[l]),
      publisher: { '@id': ORG_ID },
      about: { '@id': HOTEL_ID },
    },
  ]
}

export function pageJsonLd(meta: PageMeta) {
  const url = absoluteUrl(meta.path)
  const graph: Record<string, unknown>[] = siteGraph(meta.lang)
  graph.push({
    '@type': meta.pageType ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: meta.title,
    description: meta.description,
    inLanguage: LANG_TAG[meta.lang],
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': HOTEL_ID },
    ...(meta.breadcrumb ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
    ...(meta.basePath === '/'
      ? { mainEntity: { '@id': HOTEL_ID } }
      : meta.entities?.[0]?.['@id']
        ? { mainEntity: { '@id': meta.entities[0]['@id'] } }
        : {}),
  })
  if (meta.breadcrumb) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: meta.breadcrumb.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: absoluteUrl(c.path),
      })),
    })
  }
  graph.push(...(meta.entities ?? []))
  return { '@context': 'https://schema.org', '@graph': graph }
}

export function markdownPath(path: string) {
  return path === '/' ? '/index.md' : `${path}.md`
}
