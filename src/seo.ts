import { bookingUrl, diningVenues, experiences, faqs, site, villas, weddings } from './data/site'

export const SITE_URL = 'https://casadelipe.com'

const ORG_ID = `${SITE_URL}/#organization`
const HOTEL_ID = `${SITE_URL}/#hotel`
const WEBSITE_ID = `${SITE_URL}/#website`

type PageType = 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'FAQPage'

export type PageMeta = {
  path: string
  title: string
  description: string
  pageType?: PageType
  breadcrumb?: { name: string; path: string }[]
  /** Extra JSON-LD nodes describing the main entity of the page */
  entities?: Record<string, unknown>[]
  priority?: number
}

const brand = 'Casa De Lipe Pool Villa'
const sameAs = [site.social.facebook, site.social.instagram, site.social.line]

export const absoluteUrl = (path: string) => `${SITE_URL}${path === '/' ? '/' : path}`
const absoluteImage = (src: string) => `${SITE_URL}${src.split('?')[0]}`

function crumbs(...items: [string, string][]) {
  return [{ name: 'Home', path: '/' }, ...items.map(([name, path]) => ({ name, path }))]
}

const villaPages: PageMeta[] = villas.map((v) => ({
  path: `/villas/${v.slug}`,
  title: `${v.name} | ${brand}, Koh Lipe`,
  description: `${v.name}: ${v.size}, ${v.guests.toLowerCase()}, ${v.bed.toLowerCase()}, private pool and sea view. ${v.summary}`.slice(0, 300),
  breadcrumb: crumbs(['Villas', '/villas'], [v.name, `/villas/${v.slug}`]),
  priority: 0.9,
  entities: [
    {
      '@type': 'HotelRoom',
      '@id': `${absoluteUrl(`/villas/${v.slug}`)}#room`,
      name: v.name,
      description: [v.summary, v.description].filter(Boolean).join(' '),
      url: absoluteUrl(`/villas/${v.slug}`),
      image: [v.image, ...v.gallery].map(absoluteImage),
      floorSize: { '@type': 'QuantitativeValue', value: parseInt(v.size, 10), unitCode: 'MTK' },
      occupancy: { '@type': 'QuantitativeValue', maxValue: parseInt(v.guests, 10) },
      bed: v.bed,
      amenityFeature: [...v.amenities, ...v.features].map((name) => ({
        '@type': 'LocationFeatureSpecification',
        name,
        value: true,
      })),
      containedInPlace: { '@id': HOTEL_ID },
      potentialAction: { '@type': 'ReserveAction', target: bookingUrl() },
    },
  ],
}))

const diningPages: PageMeta[] = diningVenues.map((d) => ({
  path: `/dining/${d.slug}`,
  title: `${d.name} – ${d.kicker} | ${brand}`,
  description: `${d.name} at Casa De Lipe, Koh Lipe. ${d.summary}`.slice(0, 300),
  breadcrumb: crumbs(['Dining', '/dining'], [d.name, `/dining/${d.slug}`]),
  priority: 0.7,
  entities: [
    {
      '@type': d.slug === 'the-red-bar' ? 'BarOrPub' : 'Restaurant',
      '@id': `${absoluteUrl(`/dining/${d.slug}`)}#venue`,
      name: `${d.name} at Casa De Lipe`,
      description: d.description || d.summary,
      url: absoluteUrl(`/dining/${d.slug}`),
      image: absoluteImage(d.image),
      telephone: '+66636495942',
      address: { '@id': `${SITE_URL}/#address` },
      containedInPlace: { '@id': HOTEL_ID },
      servesCuisine: ['Thai', 'International'],
      menu: `${SITE_URL}/CasaDeLipe-Lunch-Dinner-Menu.pdf`,
    },
  ],
}))

const experiencePages: PageMeta[] = experiences.map((e) => ({
  path: `/experiences/${e.slug}`,
  title: `${e.name} | Koh Lipe Experiences at ${brand}`,
  description: `${e.name} (${e.kicker}) at Casa De Lipe, Koh Lipe. ${e.summary}`.slice(0, 300),
  breadcrumb: crumbs(['Experiences', '/experiences'], [e.name, `/experiences/${e.slug}`]),
  priority: 0.6,
  entities: [
    {
      '@type': e.category === 'sea' ? 'TouristTrip' : 'Service',
      '@id': `${absoluteUrl(`/experiences/${e.slug}`)}#experience`,
      name: e.name,
      description: [e.description, ...(e.details ?? [])].join(' '),
      url: absoluteUrl(`/experiences/${e.slug}`),
      image: absoluteImage(e.image),
      provider: { '@id': HOTEL_ID },
    },
  ],
}))

const weddingPages: PageMeta[] = weddings.map((w) => ({
  path: `/events/${w.slug}`,
  title: `${w.name} | Koh Lipe Beach Weddings at ${brand}`,
  description: `${w.summary} ${w.capacity}.`.slice(0, 300),
  breadcrumb: crumbs(['Special Events', '/events'], [w.name, `/events/${w.slug}`]),
  priority: 0.6,
  entities: [
    {
      '@type': 'Service',
      '@id': `${absoluteUrl(`/events/${w.slug}`)}#package`,
      serviceType: 'Wedding package',
      name: w.name,
      description: w.description,
      url: absoluteUrl(`/events/${w.slug}`),
      image: absoluteImage(w.image),
      provider: { '@id': HOTEL_ID },
      areaServed: 'Koh Lipe, Satun, Thailand',
    },
  ],
}))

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

const basePages: PageMeta[] = [
  {
    path: '/',
    title: 'Casa De Lipe Pool Villa | Sunset Resort Residence, Koh Lipe',
    description:
      'Casa De Lipe is an exclusive 10-villa pool resort on the sunset side of Koh Lipe, Thailand. Private beach, oceanfront villas, and Andaman views of Adang Island.',
    priority: 1,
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
    description: `Contact Casa De Lipe on Koh Lipe by phone ${site.phone} or email ${site.email}, and find answers to common questions before you arrive.`,
    pageType: 'ContactPage',
    breadcrumb: crumbs(['Contact', '/contact']),
    priority: 0.8,
    entities: [
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/contact#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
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

export const pages: PageMeta[] = basePages.map((p) => ({ ...p, ...snippets[p.path] }))

export const notFoundMeta: PageMeta = {
  path: '/404',
  title: `Page Not Found | ${brand}`,
  description: 'This page does not exist on casadelipe.com.',
}

export function findPageMeta(pathname: string): PageMeta {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  return pages.find((p) => p.path === clean) ?? notFoundMeta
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

export const siteGraph: Record<string, unknown>[] = [
  {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: brand,
    alternateName: site.name,
    url: `${SITE_URL}/`,
    logo: { '@type': 'ImageObject', url: absoluteImage(site.logo) },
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
    description:
      'An exclusive ten-villa pool resort on the sunset (west) side of Koh Lipe inside Tarutao National Park, Thailand, with a private beach and ocean-view pool villas facing Adang Island.',
    slogan: site.tagline,
    url: `${SITE_URL}/`,
    logo: absoluteImage(site.logo),
    image: site.heroSlides.map(absoluteImage),
    telephone: '+66636495942',
    email: site.email,
    address,
    hasMap: site.maps,
    numberOfRooms: 10,
    petsAllowed: false,
    knowsLanguage: ['en', 'th', 'zh'],
    amenityFeature: ['Private beach', 'Private pool villas', 'Restaurant', 'Bar', 'Free WiFi', 'Spa massage', 'Airport transfer'].map(
      (name) => ({ '@type': 'LocationFeatureSpecification', name, value: true }),
    ),
    containsPlace: villas.map((v) => ({ '@id': `${absoluteUrl(`/villas/${v.slug}`)}#room` })),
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
    inLanguage: 'en',
    publisher: { '@id': ORG_ID },
    about: { '@id': HOTEL_ID },
  },
]

export function pageJsonLd(meta: PageMeta) {
  const url = absoluteUrl(meta.path)
  const graph: Record<string, unknown>[] = [...siteGraph]
  graph.push({
    '@type': meta.pageType ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: meta.title,
    description: meta.description,
    inLanguage: 'en',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': HOTEL_ID },
    ...(meta.breadcrumb ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
    ...(meta.entities?.[0]?.['@id'] ? { mainEntity: { '@id': meta.entities[0]['@id'] } } : {}),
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
