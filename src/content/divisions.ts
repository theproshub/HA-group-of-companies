export type Division = {
  slug: string
  name: string
  description: string
  status: 'core' | 'developing'
}

export const DIVISIONS: readonly Division[] = [
  {
    slug: 'sourcing-and-supply',
    name: 'International Sourcing & Supply',
    description:
      'We assist businesses, organizations and individuals in sourcing products from international manufacturers and suppliers, with a particular focus on connecting customers in Liberia with suppliers in China.',
    status: 'core',
  },
  {
    slug: 'agriculture',
    name: 'Agricultural Produce Packaging & Value Addition',
    description:
      'We are developing opportunities to support the packaging, processing, presentation and value addition of agricultural products.',
    status: 'developing',
  },
  {
    slug: 'apparel',
    name: 'Clothing & Sportswear',
    description:
      'Through our apparel activities, we explore the production and supply of clothing, sportswear, uniforms and related products.',
    status: 'developing',
  },
  {
    slug: 'rentals',
    name: 'Chair & Event Rental Services',
    description:
      'We provide rental solutions for events, meetings, ceremonies and other occasions.',
    status: 'developing',
  },
  {
    slug: 'trade-and-ventures',
    name: 'Trade & Commercial Ventures',
    description:
      'We identify and develop commercially viable opportunities that respond to market demand and create value.',
    status: 'developing',
  },
] as const

export const DIVISIONS_NOTE =
  'As H & A grows, additional business divisions may be introduced based on market conditions, partnerships and strategic opportunities.'
