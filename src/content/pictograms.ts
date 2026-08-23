import type { PictogramName } from '@/components/Pictogram'

/**
 * Maps content slugs to their illustration. Kept beside the content rather
 * than inside the components so adding a division or sector is one edit here,
 * and a missing entry is a type error rather than a blank space.
 */
export const DIVISION_ART: Record<string, PictogramName> = {
  'sourcing-and-supply': 'container',
  agriculture: 'produce',
  apparel: 'garment',
  rentals: 'chair',
  'trade-and-ventures': 'exchange',
}

export const INDUSTRY_ART: Record<string, PictogramName> = {
  education: 'book',
  agriculture: 'produce',
  'retail-and-wholesale': 'storefront',
  'corporate-and-office': 'desk',
  construction: 'blockwork',
  'events-and-hospitality': 'chair',
  'clothing-and-sports': 'garment',
  'ngos-and-development': 'pallet',
}
