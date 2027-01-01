export const site = {
  name: 'Casa De Lipe',
  tagline: 'The Ultimate Sunset Pool Villa Residence on Koh Lipe',
  phone: '(+66) 63-649-5942',
  phoneHref: 'tel:+66636495942',
  email: 'casadelipe@gmail.com',
  emailHref: 'mailto:casadelipe@gmail.com',
  lineId: '@123lfhjq',
  address: '88 M.8 Koh Lipe, T. Koh Sarai, Mueang Satun, Satun, 91000 Thailand',
  maps: 'https://maps.google.com/?q=Casa+De+Lipe+Koh+Lipe',
  /** Published pin for the resort on the sunset shore of Koh Lipe. */
  geo: { latitude: 6.4888, longitude: 99.2965 },
  /** Same windows as the Hoteliers.Guru booking engine. */
  checkIn: { from: '14:00', until: '20:00' },
  checkOut: { from: '06:00', until: '11:00' },
  social: {
    facebook: 'https://www.facebook.com/casadelipe/',
    instagram: 'https://www.instagram.com/casadelipe/',
    line: 'https://line.me/R/ti/p/@123lfhjq',
  },
  logo: '/images/logo-casa.webp?v=2',
  hero: '/images/hero-aerial.webp?v=6',
  /** Used when heroVideo is empty — crossfade slideshow on the homepage. */
  heroSlides: [
    '/images/hero-aerial.webp?v=6',
    '/images/hero-slide-2.webp?v=3',
    '/images/hero-slide-3.webp?v=2',
    '/images/hero-slide-4.webp',
    '/images/hero-slide-5.webp',
  ],
  /** Header slideshow on the Villas page. */
  villasHeaderSlides: [
    '/images/villas-header-2.webp?v=2',
    '/images/villas-header-3.webp?v=6',
    '/images/villas-header-4.webp?v=1',
    '/images/villas-header-5.webp?v=1',
  ],
  /** Drop an MP4 at public/videos/casa-de-lipe-hero.mp4 (or set a remote URL). */
  heroVideo: '',
  /** Portrait (9:16) resort tour shown on the homepage; loads only when a visitor presses play. */
  tourVideo: '/videos/casa-de-lipe-tour.mp4?v=1',
  tourPoster: '/images/resort-tour-poster.webp?v=2',
  /** ISO 8601 length and first publish date, used for search engines. */
  tourDuration: 'PT1M15S',
  tourUploaded: '2026-12-30T23:40:00+07:00',
  /** The narration is in Thai, so only the other languages carry subtitles. */
  tourSubtitles: {
    en: '/videos/casa-de-lipe-tour.en.vtt?v=1',
    zh: '/videos/casa-de-lipe-tour.zh.vtt?v=1',
  } as Record<string, string | undefined>,
  story: '/images/story.webp?v=1',
  staff: '/images/staff.webp?v=1',
  booking: {
    baseUrl: 'https://ibe.hoteliers.guru/ibe/search-room-rate',
    hotelId: '5346',
    language: 'en',
  },
}

/** Hoteliers.Guru opens Simplified Chinese only for `zh`. `zh_CN` falls back to English. */
export const bookingLanguage = { en: 'en', th: 'th', zh: 'zh' } as const

/** Build Hoteliers.Guru IBE search URL (same engine as casadelipe.com). */
export function bookingUrl(opts?: {
  checkIn?: string
  checkOut?: string
  rooms?: number | string
  adults?: number | string
  children?: number | string
  promoCode?: string
  language?: string
}) {
  const params = new URLSearchParams({
    hotel_id: site.booking.hotelId,
    language: opts?.language ?? site.booking.language,
    check_in: opts?.checkIn ?? '',
    check_out: opts?.checkOut ?? '',
    chknoofroom: String(opts?.rooms ?? 1),
    total_adult: String(opts?.adults ?? 1),
    total_child: String(opts?.children ?? 0),
  })
  if (opts?.promoCode) params.set('promoCode', opts.promoCode)
  // Drop empty date params so the IBE can use its own defaults
  if (!opts?.checkIn) params.delete('check_in')
  if (!opts?.checkOut) params.delete('check_out')
  return `${site.booking.baseUrl}?${params.toString()}`
}
