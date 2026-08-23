export type SourcingStep = {
  number: number
  title: string
  description: string
  details?: readonly string[]
}

export const SOURCING_INTRO =
  'International sourcing is currently one of H & A Group of Companies’ primary areas of operation. We work to connect customers with suitable international suppliers and coordinate the sourcing process according to the customer’s requirements.'

export const SOURCING_CHALLENGES: readonly string[] = [
  'Supplier reliability',
  'Product quality',
  'Pricing',
  'Communication',
  'Minimum order quantities',
  'Shipping and logistics',
] as const

export const SOURCING_SERVICES: readonly string[] = [
  'Product identification',
  'Supplier research',
  'Supplier comparison',
  'Price negotiation',
  'Product specification confirmation',
  'Sample coordination',
  'Procurement coordination',
  'Quality-control coordination',
  'Packaging coordination',
  'Shipping coordination',
  'Delivery coordination',
  'Supplier communication',
  'Order tracking',
] as const

export const SOURCING_STEPS: readonly SourcingStep[] = [
  {
    number: 1,
    title: 'Customer Request',
    description: 'The customer tells us what they need.',
    details: [
      'Product name',
      'Quantity',
      'Specifications',
      'Quality requirements',
      'Budget',
      'Delivery destination',
      'Required delivery timeline',
    ],
  },
  {
    number: 2,
    title: 'Product & Market Research',
    description:
      'Our team researches suitable suppliers and available options based on the customer’s requirements.',
  },
  {
    number: 3,
    title: 'Supplier Identification',
    description:
      'We identify potential manufacturers or suppliers and compare available options.',
  },
  {
    number: 4,
    title: 'Price & Specification Review',
    description: 'We evaluate the full cost and feasibility picture before quoting.',
    details: [
      'Product price',
      'Specifications',
      'Minimum order quantity',
      'Production requirements',
      'Packaging',
      'Shipping considerations',
      'Other relevant costs',
    ],
  },
  {
    number: 5,
    title: 'Customer Quotation',
    description:
      'We prepare a quotation based on the customer’s requirements and the applicable sourcing and logistics costs.',
  },
  {
    number: 6,
    title: 'Customer Confirmation',
    description:
      'Once the customer approves the quotation and agreed terms, the order moves to procurement.',
  },
  {
    number: 7,
    title: 'Procurement',
    description: 'We coordinate the purchase with the selected supplier.',
  },
  {
    number: 8,
    title: 'Quality Control',
    description:
      'Where applicable, we coordinate product verification, inspection, samples, photographs, videos or other quality-control measures.',
  },
  {
    number: 9,
    title: 'Shipping & Logistics',
    description:
      'We coordinate the movement of the goods through the agreed shipping arrangements.',
  },
  {
    number: 10,
    title: 'Delivery',
    description: 'The goods are delivered to the agreed destination.',
  },
  {
    number: 11,
    title: 'Customer Follow-Up',
    description:
      'We follow up with the customer to confirm satisfaction and identify opportunities for continued business.',
  },
] as const

export const SOURCING_GOAL =
  'Source professionally. Deliver reliably. Build relationships that last.'
