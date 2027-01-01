/** Header and footer destinations. Kept separate from full catalog copy so the first load stays small. */
export const villaNav = [
  { slug: 'honeymoon-oceanfront-villa-with-private-pool', name: 'Honeymoon Oceanfront Villa With Private Pool' },
  { slug: 'honeymoon-ocean-view-villa-with-private-pool', name: 'Honeymoon Ocean View Villa With Private Pool' },
  { slug: 'deluxe-ocean-view-villa-with-private-pool', name: 'Deluxe Ocean View Villa With Private Pool' },
  { slug: 'family-ocean-view-villa-with-private-pool', name: 'Family Ocean View Villa With Private Pool' },
] as const

export const diningNav = [
  { slug: 'the-deck', name: 'The Deck' },
  { slug: 'the-red-bar', name: 'The Red Bar' },
] as const

export const experienceNav = [
  'kayaking',
  'massage',
  'island-tour-join',
  'island-tour-private',
  'sunset-catamaran',
] as const

export const weddingNav = ['romantic-western-wedding', 'thai-serenity-wedding'] as const
