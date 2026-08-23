export type Industry = {
  slug: string
  name: string
  blurb: string
  products: readonly string[]
}

export const INDUSTRIES: readonly Industry[] = [
  {
    slug: 'education',
    name: 'Education',
    blurb: 'Supporting schools and educational institutions with learning materials and facilities.',
    products: [
      'School bags',
      'Books',
      'Teaching materials',
      'Educational supplies',
      'School furniture',
      'Uniforms',
      'Other educational products',
    ],
  },
  {
    slug: 'agriculture',
    name: 'Agriculture',
    blurb: 'Equipping farms and agribusinesses for production, processing and value addition.',
    products: [
      'Agricultural equipment',
      'Farm supplies',
      'Packaging materials',
      'Agricultural technology',
      'Processing equipment',
      'Value-addition solutions',
    ],
  },
  {
    slug: 'retail-and-wholesale',
    name: 'Retail & Wholesale',
    blurb: 'We support businesses seeking products for resale and distribution.',
    products: ['Products for resale', 'Products for distribution'],
  },
  {
    slug: 'corporate-and-office',
    name: 'Corporate & Office',
    blurb: 'Outfitting offices and supporting corporate identity and operations.',
    products: [
      'Office supplies',
      'Furniture',
      'Promotional materials',
      'Corporate merchandise',
      'Equipment',
    ],
  },
  {
    slug: 'construction',
    name: 'Construction',
    blurb: 'Exploring sourcing opportunities for building projects and site operations.',
    products: [
      'Construction materials',
      'Tools',
      'Equipment',
      'Safety materials',
      'Related supplies',
    ],
  },
  {
    slug: 'events-and-hospitality',
    name: 'Events & Hospitality',
    blurb: 'Supplying the furniture, equipment and materials that events and venues run on.',
    products: [
      'Chairs',
      'Event equipment',
      'Furniture',
      'Promotional materials',
      'Hospitality supplies',
    ],
  },
  {
    slug: 'clothing-and-sports',
    name: 'Clothing & Sports',
    blurb: 'Sourcing and developing apparel, sportswear and branded clothing.',
    products: [
      'Clothing',
      'Sportswear',
      'Uniforms',
      'Branded apparel',
      'Promotional clothing',
    ],
  },
  {
    slug: 'ngos-and-development',
    name: 'Non-Governmental & Development Organizations',
    blurb: 'Supporting programme delivery with reliable procurement and project supplies.',
    products: [
      'Project supplies',
      'Educational materials',
      'Equipment',
      'Promotional materials',
      'General procurement solutions',
    ],
  },
] as const
