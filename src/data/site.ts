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
  logo: '/images/logo-casa.webp?v=1',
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
  tourPoster: '/images/resort-tour-poster.webp?v=1',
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

export type Villa = {
  slug: string
  name: string
  size: string
  type: string
  guests: string
  bed: string
  image: string
  gallery: string[]
  /** Extra photos shown below copy (lightbox), same pattern as dining */
  photos?: string[]
  summary: string
  description: string
  amenities: string[]
  features: string[]
}

export const villas: Villa[] = [
  {
    slug: 'honeymoon-oceanfront-villa-with-private-pool',
    name: 'Honeymoon Oceanfront Villa With Private Pool',
    size: '42 sqm',
    type: 'Pool Villa',
    guests: '2 Persons',
    bed: 'King Bed',
    image: '/images/honeymoon-oceanfront-villa-with-private-pool-home.webp?v=1',
    gallery: [
      '/images/villas-header-3.webp?v=6',
      '/images/honeymoon-oceanfront-villa-with-private-pool.webp?v=3',
      '/images/honeymoon-oceanfront-villa-with-private-pool-slide-3.webp?v=1',
    ],
    photos: [
      '/images/honeymoon-oceanfront-villa-with-private-pool-photo-11.webp?v=1',
      '/images/honeymoon-oceanfront-villa-with-private-pool-photo-7.webp?v=1',
      '/images/honeymoon-oceanfront-villa-with-private-pool-photo-8.webp?v=1',
      '/images/honeymoon-oceanfront-villa-with-private-pool-photo-14.webp?v=1',
      '/images/honeymoon-oceanfront-villa-with-private-pool-photo-12.webp?v=1',
      '/images/honeymoon-oceanfront-villa-with-private-pool-photo-13.webp?v=1',
      '/images/honeymoon-oceanfront-villa-with-private-pool-photo-10.webp?v=1',
      '/images/honeymoon-oceanfront-villa-with-private-pool-photo-9.webp?v=1',
      '/images/honeymoon-oceanfront-villa-with-private-pool-photo-1.webp?v=1',
      '/images/honeymoon-oceanfront-villa-with-private-pool.webp?v=3',
      '/images/honeymoon-oceanfront-villa-with-private-pool-photo-15.webp?v=1',
    ],
    summary:
      'Set apart in its own corner of Casa De Lipe, this villa offers the most secluded stay on the property.',
    description:
      'Watch a mesmerising sunset from your private balcony as you relax in the villa’s plunge pool. Spend a romantic evening in the private indoor dining area, where our butler and chef create a memorable experience just for you.',
    amenities: ['42 sqm', '2 Persons', 'Private Pool', 'Balcony', 'Sea View', 'King Bed'],
    features: [
      'Smart TV',
      'Mini Bar',
      'Hair Dryer',
      'WiFi Internet Access',
      'Individually Controlled A/C',
    ],
  },
  {
    slug: 'honeymoon-ocean-view-villa-with-private-pool',
    name: 'Honeymoon Ocean View Villa With Private Pool',
    size: '44 sqm',
    type: 'Pool Villa',
    guests: '2 Persons',
    bed: 'King Bed',
    image: '/images/villas-header-4.webp?v=1',
    gallery: [
      '/images/villas-header-4.webp?v=1',
      '/images/honeymoon-ocean-view-villa-with-private-pool.webp?v=1',
      '/images/honeymoon-ocean-view-villa-with-private-pool-slide-3.webp?v=1',
    ],
    photos: [
      '/images/honeymoon-ocean-view-villa-with-private-pool-photo-2.webp?v=1',
      '/images/honeymoon-ocean-view-villa-with-private-pool.webp?v=1',
      '/images/honeymoon-ocean-view-villa-with-private-pool-photo-1.webp?v=1',
      '/images/honeymoon-ocean-view-villa-with-private-pool-photo-4.webp?v=1',
      '/images/honeymoon-ocean-view-villa-with-private-pool-slide-3.webp?v=1',
      '/images/villas-header-4.webp?v=1',
      '/images/honeymoon-ocean-view-villa-with-private-pool-photo-3.webp?v=1',
    ],
    summary:
      'Located near the resort’s swimming pool, a peaceful spot for everyone to unwind.',
    description:
      'These villas offer fantastic views across to Adang Island. Enjoy the vista as you soak in the pool on your private balcony, or admire it from bed through the well-appointed sliding doors.',
    amenities: ['44 sqm', '2 Persons', 'Private Pool', 'Balcony', 'Sea View', 'King Bed'],
    features: [
      'Smart TV',
      'Mini Bar',
      'Hair Dryer',
      'WiFi Internet Access',
      'Individually Controlled A/C',
    ],
  },
  {
    slug: 'deluxe-ocean-view-villa-with-private-pool',
    name: 'Deluxe Ocean View Villa With Private Pool',
    size: '42 sqm',
    type: 'Pool Villa',
    guests: '2 Persons',
    bed: 'King or Twin',
    image: '/images/villas-header-2.webp?v=2',
    gallery: [
      '/images/villas-header-2.webp?v=2',
      '/images/deluxe-ocean-view-villa-with-private-pool.webp?v=2',
      '/images/deluxe-ocean-view-villa-with-private-pool-slide-3.webp?v=1',
    ],
    photos: [
      '/images/deluxe-ocean-view-villa-with-private-pool.webp?v=2',
      '/images/deluxe-ocean-view-villa-with-private-pool-slide-3.webp?v=1',
      '/images/deluxe-ocean-view-villa-with-private-pool-photo-3.webp?v=1',
      '/images/deluxe-ocean-view-villa-with-private-pool-photo-4.webp?v=1',
      '/images/deluxe-ocean-view-villa-with-private-pool-photo-1.webp?v=1',
      '/images/deluxe-ocean-view-villa-with-private-pool-photo-2.webp?v=1',
      '/images/deluxe-ocean-view-villa-with-private-pool-photo-8.webp?v=1',
      '/images/villas-header-2.webp?v=2',
    ],
    summary:
      'The Deluxe Ocean View Villa With Private Pool has a spacious private balcony overlooking its own pool, surrounded by lush tropical greenery, with ocean views from the top of the hill.',
    description: '',
    amenities: [
      '42 sqm',
      '2 Persons',
      'Private Pool',
      'Balcony',
      'Sea View',
      'One King Bed or Twin Beds',
    ],
    features: [
      'Smart TV',
      'Mini Bar',
      'Hair Dryer',
      'WiFi Internet Access',
      'Individually Controlled A/C',
    ],
  },
  {
    slug: 'family-ocean-view-villa-with-private-pool',
    name: 'Family Ocean View Villa With Private Pool',
    size: '50 sqm',
    type: 'Family Villa',
    guests: '4 Persons',
    bed: 'Two King Beds',
    image: '/images/villas-header-5.webp?v=1',
    gallery: [
      '/images/villas-header-5.webp?v=1',
      '/images/family-ocean-view-villa-with-private-pool.webp?v=1',
      '/images/villas-header-1.webp?v=1',
      '/images/family-ocean-view-villa-with-private-pool-b.webp?v=1',
      '/images/family-ocean-view-villa-with-private-pool-b-slide-3.webp?v=1',
    ],
    photos: [
      '/images/family-ocean-view-villa-with-private-pool-photo-5.webp?v=1',
      '/images/family-ocean-view-villa-with-private-pool.webp?v=1',
      '/images/villas-header-5.webp?v=1',
      '/images/family-ocean-view-villa-with-private-pool-photo-1.webp?v=1',
      '/images/family-ocean-view-villa-with-private-pool-photo-2.webp?v=1',
      '/images/family-ocean-view-villa-with-private-pool-photo-3.webp?v=1',
      '/images/family-ocean-view-villa-with-private-pool-photo-4.webp?v=1',
      '/images/family-ocean-view-villa-with-private-pool-b-photo-1.webp?v=1',
      '/images/villas-header-1.webp?v=1',
      '/images/family-ocean-view-villa-with-private-pool-b.webp?v=1',
      '/images/family-ocean-view-villa-with-private-pool-b-photo-4.webp?v=1',
      '/images/family-ocean-view-villa-with-private-pool-b-photo-9.webp?v=1',
      '/images/family-ocean-view-villa-with-private-pool-b-photo-2.webp?v=1',
      '/images/family-ocean-view-villa-with-private-pool-b-photo-3.webp?v=1',
      '/images/family-ocean-view-villa-with-private-pool-b-slide-3.webp?v=1',
      '/images/family-ocean-view-villa-with-private-pool-b-photo-6.webp?v=1',
      '/images/family-ocean-view-villa-with-private-pool-b-photo-7.webp?v=1',
    ],
    summary:
      'Take a dip in the private pool on your terrace and admire unobstructed views of the lush landscape and shoreline, a scene of absolute tranquillity.',
    description: '',
    amenities: [
      '50 sqm',
      '4 Persons',
      'Private Pool',
      'Balcony',
      'Sea View',
      'Two King Beds',
    ],
    features: [
      'Smart TV',
      'Mini Bar',
      'Hair Dryer',
      'WiFi Internet Access',
      'Individually Controlled A/C',
    ],
  },
]

export type DiningVenue = {
  slug: string
  name: string
  kicker: string
  image: string
  gallery?: string[]
  /** Extra photos shown below copy (lightbox) */
  photos?: string[]
  summary: string
  description: string
  details?: string[]
  sections?: { title: string; body: string }[]
  hours?: { label: string; time: string }[]
}

export const diningVenues: DiningVenue[] = [
  {
    slug: 'the-deck',
    name: 'The Deck',
    kicker: 'All-Day Dining Restaurant',
    image: '/images/the-deck-1.webp?v=2',
    gallery: [
      '/images/the-deck-1.webp?v=2',
      '/images/the-deck-2.webp?v=3',
      '/images/the-deck-3.webp?v=2',
    ],
    photos: [
      '/images/the-deck-1.webp?v=2',
      '/images/the-deck-2.webp?v=3',
      '/images/the-deck-3.webp?v=2',
      '/images/the-deck-photo-1.webp?v=1',
      '/images/the-deck-photo-2.webp?v=1',
      '/images/the-deck-photo-3.webp?v=1',
      '/images/the-deck-photo-4.webp?v=1',
      '/images/the-deck-photo-5.webp?v=1',
      '/images/the-deck-photo-6.webp?v=1',
      '/images/the-deck-photo-7.webp?v=1',
      '/images/the-deck-photo-8.webp?v=1',
      '/images/the-deck-photo-9.webp?v=1',
      '/images/the-deck-photo-10.webp?v=1',
      '/images/the-deck-photo-11.webp?v=1',
      '/images/the-deck-photo-12.webp?v=1',
    ],
    summary:
      'Open-air dining beside the pool, serving breakfast, lunch and dinner with views of the west shore of Koh Lipe.',
    description:
      'Start the day with breakfast on the terrace, then come back for Thai favourites and international dishes at lunch or dinner. Take a table by the pool and enjoy an unhurried meal in the sea breeze.',
    hours: [
      { label: 'Breakfast', time: '7.00 AM – 10.30 AM' },
      { label: 'Lunch', time: '11.00 AM – 2.00 PM' },
      { label: 'Dinner', time: '5.00 PM – 8.00 PM' },
    ],
    sections: [
      {
        title: 'Honeymoon Oceanfront Villa Deck',
        body: 'Reserved exclusively for Honeymoon Oceanfront Villa With Private Pool guests, this spot offers a 180-degree panoramic view of Adang Island, the perfect setting for a romantic dinner.',
      },
      {
        title: 'Special Romantic Dinner',
        body: 'Indulge your culinary fantasies with the ultimate private dining experience, created by the Casa De Lipe team. Arrange the dinner of your dreams at the location of your choice: a romantic dinner for two can be set on the beach, on your balcony or privately on the deck.',
      },
    ],
  },
  {
    slug: 'the-red-bar',
    name: 'The Red Bar',
    kicker: 'Sunset Drinks',
    image: '/images/the-red-bar.webp?v=2',
    gallery: [
      '/images/the-red-bar.webp?v=2',
      '/images/the-red-bar-2.webp?v=2',
      '/images/the-red-bar-3.webp?v=2',
    ],
    photos: [
      '/images/the-red-bar.webp?v=2',
      '/images/the-red-bar-2.webp?v=2',
      '/images/the-red-bar-3.webp?v=2',
      '/images/the-red-bar-photo-1.webp?v=1',
      '/images/the-red-bar-photo-2.webp?v=1',
      '/images/the-red-bar-photo-3.webp?v=1',
      '/images/the-red-bar-photo-4.webp?v=1',
      '/images/the-red-bar-photo-5.webp?v=1',
      '/images/the-red-bar-photo-6.webp?v=1',
    ],
    summary:
      'Beachfront alfresco bar for fresh juices, classic cocktails, and snacks as the sun drops into the Andaman.',
    description:
      'Sip fresh juices and classic cocktails at this blissful beachfront alfresco bar. Curb afternoon hunger with delicious snacks served right to your lounger. Relax against the glowing backdrop of the sunset and savour a romantic moment, cocktail in hand, as the sun dips below the horizon.',
    hours: [
      { label: 'Lunch', time: '11.00 AM – 2.00 PM' },
      { label: 'Dinner', time: '5.00 PM – 8.00 PM' },
    ],
  },
]

export type Experience = {
  slug: string
  name: string
  category: 'wellness' | 'sea'
  kicker: string
  image: string
  gallery?: string[]
  summary: string
  description: string
  details?: string[]
  hours?: { label: string; time: string }[]
}

export const experiences: Experience[] = [
  {
    slug: 'kayaking',
    name: 'Kayaking',
    category: 'sea',
    kicker: '60 mins',
    image: '/images/exp-kayaking.webp?v=1',
    summary:
      'Create your own adventure! Explore the rich marine life of Koh Lipe in one of our clear kayaks and enjoy the amazing sight of coral and fish in the water beneath you.',
    description:
      'Create your own adventure! Explore the rich marine life of Koh Lipe in one of our clear kayaks and enjoy the amazing sight of coral and fish in the water beneath you.',
    details: ['Duration: 60 minutes', 'Clear kayak over coral gardens', 'Best enjoyed in calm morning water'],
  },
  {
    slug: 'massage',
    name: 'Massage',
    category: 'wellness',
    kicker: 'Spa Treatment',
    image: '/images/exp-massage.webp?v=2',
    summary:
      'Indulge in a rejuvenating spa treatment on your balcony or at our spa.',
    description:
      'Indulge in a rejuvenating spa treatment on your balcony or at our spa.',
    details: [
      'Foot Massage: 60 mins',
      'Traditional Thai Massage: 60 mins',
      'Traditional Thai Oil Massage: 60 mins',
      'Tension Reliever: 60 mins',
    ],
  },
  {
    slug: 'island-tour-join',
    name: 'Island Tour Join Trip',
    category: 'sea',
    kicker: '5–6 hours',
    image: '/images/exp-island-tour-join.webp?v=1',
    summary:
      'Join fellow travellers on a shared boat trip to snorkel around the islands near Koh Lipe, with a guide, snorkelling gear and lunch included.',
    description:
      'A relaxed way to see more of the Andaman in one day. We leave from our private beach in the morning and return in the afternoon.',
    details: [
      'Duration: Approximately 5-6 hours, depending on the tides and weather conditions',
      'Programme Outline:',
      '9.30 am Depart from Casa De Lipe’s private beach',
      '3.00 pm Arrive back at Casa De Lipe',
      'Included: Transportation, guide, water, snorkelling equipment and life jacket',
      'Included: Lunch box',
      '*Please reserve at least 1 day in advance.',
      'Trips depend on weather conditions.',
    ],
  },
  {
    slug: 'island-tour-private',
    name: 'Island Tour Private Trip',
    category: 'sea',
    kicker: '5–6 hours · Private',
    image: '/images/exp-island-tour-private.webp?v=1',
    summary:
      'Explore the islands near Koh Lipe on your own private boat with a guide, snorkelling gear and lunch included.',
    description:
      'With the boat reserved for your party, this trip suits couples, families and friends who want a day at sea to themselves.',
    details: [
      'Duration: Approximately 5-6 hours, depending on the tides and weather conditions',
      'Programme Outline:',
      '9.30 am Depart from Casa De Lipe’s private beach',
      '3.00 pm Arrive back at Casa De Lipe',
      'Included: Transportation, guide, water, snorkelling equipment and life jacket',
      'Included: Lunch box',
      '*Please reserve at least 1 day in advance.',
      'Trips depend on weather conditions.',
    ],
  },
  {
    slug: 'sunset-catamaran',
    name: 'Sunset Catamaran Join Trip',
    category: 'sea',
    kicker: '2 hours',
    image: '/images/exp-sunset-catamaran.webp?v=1',
    summary:
      'Enjoy an exciting yet relaxing outing at sea aboard a luxury catamaran, and watch a beautiful sunset in the middle of the Andaman Sea.',
    description:
      'Enjoy an exciting yet relaxing outing at sea aboard a luxury catamaran, and watch a beautiful sunset in the middle of the Andaman Sea.',
    details: [
      'Duration: Approximately 2 hours, depending on the tides and weather conditions',
      'Included: Snacks and transfer from the resort',
      '*Please reserve at least 1 day in advance.',
      'Trips depend on weather conditions.',
    ],
  },
]

export type Wedding = {
  slug: string
  name: string
  image: string
  capacity: string
  summary: string
  description: string
  highlights: string[]
  ceremony: string[]
}

export const weddings: Wedding[] = [
  {
    slug: 'romantic-western-wedding',
    name: 'Romantic Western Wedding Package',
    image: '/images/wedding-western.webp?v=1',
    capacity: 'Up to 30 guests · Package price includes service charge and applicable tax',
    summary:
      'Say “I do” on the white sand of Koh Lipe, with a beachfront canopy, floral aisle, and a celebrant by the Andaman.',
    description:
      'Celebrate your love amidst the stunning beauty of Koh Lipe. A wedding is a sacred union where two hearts become one — a momentous occasion filled with love, traditions, and cherished memories. This package blends the serenity of Koh Lipe’s beaches with the magic of your love story.',
    highlights: [
      'Romantic bedroom setup on your wedding night',
      'Personal wedding planner',
      'Wedding celebrant for vows and rings',
      'Unity Sand Ceremony',
      'Resort wedding certificate (non-legal keepsake)',
      'Beachfront wedding ceremony',
    ],
    ceremony: [
      'Wedding canopy with floral decorations',
      'Ceremonial table with flower centrepiece',
      'Flower petals along the aisle',
      '4 flower stands, bridal bouquet, groom’s boutonniere, and 4 guest boutonnieres',
      'Bridal toast with a bottle of sparkling wine',
    ],
  },
  {
    slug: 'thai-serenity-wedding',
    name: 'Thai Serenity Wedding Experience',
    image: '/images/wedding-thai.webp?v=1',
    capacity: 'Up to 30 guests · Package price includes service charge and applicable tax',
    summary:
      'A traditional Thai ceremony on Koh Lipe — monk blessing, Khan Mak procession, and Rod-Nam-Sang water blessing.',
    description:
      'Discover the essence of Thai wedding traditions on Koh Lipe. A traditional Thai wedding comprises two distinct but equally important parts: the legal and ceremonial aspects. While legal formalities are handled separately, the heart of the ceremony lies in the sacred union witnessed by loved ones.',
    highlights: [
      'Seating for up to 30 guests',
      'Dedicated wedding planner',
      'Romantic floral decorations in your room on the wedding night',
      'Resort exclusive wedding certificate (non-legal)',
    ],
    ceremony: [
      'Monk Blessing Ceremony',
      'Khan Mak (engagement tray) procession',
      'Rod-Nam-Sang water blessing with a conch shell',
      'Buddhist altar with offerings',
      'Elegant fabric and floral designs at the ceremony station',
      'Water blessing altar adorned with flowers',
      'Wedding garlands for the bride and groom',
      'Corsages for the groom and special guests',
    ],
  },
]

export const faqs = [
  {
    q: 'Where is Casa De Lipe?',
    a: 'Casa De Lipe sits on the sunset (west) side of Koh Lipe, Satun — often called the Maldives of Thailand — inside Tarutao National Park, Thailand’s first national marine park. The address is 88 M.8 Koh Lipe, T. Koh Sarai, Mueang Satun, Satun 91000.',
  },
  {
    q: 'What time is check-in and check-out?',
    a: 'Check-in is from 2:00 PM to 8:00 PM. Check-out is from 6:00 AM to 11:00 AM. Please tell us your arrival time if you expect to reach the island later in the afternoon.',
  },
  {
    q: 'How do I get to the resort?',
    a: 'Fly into Hat Yai International Airport or Trang Airport, then take the resort limousine to Pakbara Pier and the ferry to Koh Lipe. Surrounding islands such as Tarutao and Kai can be seen on the way. Our team can arrange the full transfer.',
  },
  {
    q: 'How many villas are there?',
    a: 'There are just 10 villas: Honeymoon Oceanfront, Honeymoon Ocean View, Deluxe Ocean View and Family Ocean View, each with a private pool, balcony and sea view.',
  },
  {
    q: 'Is there a private beach?',
    a: 'Yes. Casa De Lipe has its own private beach on the sunset side of the island. Guests can walk from villa to sand without leaving the property.',
  },
  {
    q: 'What time is breakfast, lunch, and dinner?',
    a: 'Breakfast is served 7.00–10.30 AM, lunch 11.00 AM–2.00 PM, and dinner 5.00–8.00 PM.',
  },
  {
    q: 'Can you arrange island tours and kayaking?',
    a: 'Yes. Clear-kayak sessions, shared or private island tours, sunset catamaran trips, and in-villa or spa massage can be booked through the resort. Tours require reservation at least one day in advance and depend on weather and tides.',
  },
  {
    q: 'Do you host weddings?',
    a: 'Yes. We host western beachfront ceremonies and traditional Thai serenity weddings for up to 30 guests, with a planner, floral décor, and a commemorative resort certificate.',
  },
  {
    q: 'Are the villas for sale?',
    a: 'Selected residences on the sunset side of Lipe Island may be available. Please contact the team for current villa-for-sale details.',
  },
]

export type GalleryItem = { src: string; category: string }

export const gallery: GalleryItem[] = [
  ...[
    '01.webp',
    '02.webp',
    '03.webp',
    '04.webp',
    '05.webp',
    '06.webp',
    '07.webp',
    '08.webp',
    '09.webp',
    '10.webp',
    '11.webp',
    '12.webp',
    '13.webp',
    '14.webp',
    '15.webp',
    '16.webp',
    '17.webp',
    '18.webp',
  ].map((file) => ({
    src: `/images/gallery-overview-${file}?v=1`,
    category: 'Overview',
  })),
  ...Array.from({ length: 50 }, (_, i) => {
    const n = String(i + 1).padStart(2, '0')
    return {
      src: `/images/gallery-resort-${n}.webp?v=1`,
      category: 'Resort',
    }
  }),
  ...Array.from({ length: 30 }, (_, i) => {
    const n = String(i + 1).padStart(2, '0')
    return {
      src: `/images/gallery-villas-${n}.webp?v=1`,
      category: 'Villas',
    }
  }),
  ...Array.from({ length: 26 }, (_, i) => {
    const n = String(i + 1).padStart(2, '0')
    return {
      src: `/images/gallery-dining-${n}.webp?v=1`,
      category: 'Dining',
    }
  }),
  ...Array.from({ length: 6 }, (_, i) => {
    const n = String(i + 1).padStart(2, '0')
    return {
      src: `/images/gallery-walking-street-${n}.webp?v=1`,
      category: 'Walking Street',
    }
  }),
  ...Array.from({ length: 12 }, (_, i) => {
    const n = String(i + 1).padStart(2, '0')
    return {
      src: `/images/gallery-island-${n}.webp?v=1`,
      category: 'Around Koh Lipe',
    }
  }),
]

export const testimonials = [
  {
    quote:
      'A literal sanctuary at the edge of the Andaman. The moment you step into Casa De Lipe, the island slows down and the sunset takes over.',
    name: 'Jameson R.',
    source: 'Booking.com',
    score: '8.9/10',
    stars: 5,
  },
  {
    quote:
      'Best sunset on Koh Lipe. We walked to the private beach every evening, then slept to the sound of the sea with Adang Island on the horizon.',
    name: 'Elena V.',
    source: 'Agoda',
    score: '8.8/10',
    stars: 5,
  },
  {
    quote:
      'Ten villas, private pools, and service that appears exactly when you need it. We will be back next season.',
    name: 'Sarah M.',
    source: 'Direct Guest',
    stars: 5,
  },
]

export const distances = [
  { label: 'Private Beach', value: 'On the property', note: 'Sunset shore' },
  { label: 'Walking Street', value: '10 mins walk', note: 'Island centre' },
  { label: 'North Point Beach', value: '35 mins walk', note: 'From Hotel' },
  { label: 'Koh Kai', value: 'Island day trip', note: 'Nearby islands' },
]

export const homeHighlights = [
  {
    title: 'Private Beach',
    text: 'On the property. Sunset shore.',
    image: '/images/highlight-private-beach-2.webp?v=1',
    to: '/location',
    focus: 'focus-highlight-private',
  },
  {
    title: 'Walking Street',
    text: 'A 10-minute walk to the island centre.',
    image: '/images/highlight-walking-street.webp?v=1',
    to: '/gallery?category=walking-street',
    focus: 'focus-highlight-walking',
  },
  {
    title: 'North Point Beach',
    text: 'A 35-minute walk from the hotel.',
    image: '/images/highlight-private-beach.webp?v=1',
    to: '/gallery?category=around-koh-lipe',
    focus: 'focus-highlight-beach',
  },
  {
    title: 'Koh Kai',
    text: 'Island day trip. Nearby islands.',
    image: '/images/highlight-koh-kai.webp?v=1',
    to: '/experiences/island-tour-join',
    focus: 'focus-highlight-kai',
  },
]
