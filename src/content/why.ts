export type WhyPoint = { number: number; title: string; description: string }

export const WHY_POINTS: readonly WhyPoint[] = [
  {
    number: 1,
    title: 'Local Understanding, Global Connections',
    description:
      'We understand the Liberian market while building connections with international suppliers and manufacturers.',
  },
  {
    number: 2,
    title: 'Customer-Centered Approach',
    description:
      'We begin with the customer’s requirements and work toward identifying the most appropriate solution.',
  },
  {
    number: 3,
    title: 'Procurement Support',
    description:
      'We help customers navigate the complexities of international sourcing and procurement.',
  },
  {
    number: 4,
    title: 'Supplier Comparison',
    description:
      'Where appropriate, we compare available suppliers and options rather than relying on a single source.',
  },
  {
    number: 5,
    title: 'Quality Consideration',
    description:
      'We take product specifications and quality requirements seriously throughout the sourcing process.',
  },
  {
    number: 6,
    title: 'Transparency',
    description:
      'We seek to communicate clearly about product costs, requirements, timelines and logistics.',
  },
  {
    number: 7,
    title: 'End-to-End Support',
    description:
      'Our objective is to support the customer from the initial sourcing request through procurement, logistics and delivery.',
  },
  {
    number: 8,
    title: 'Relationship-Driven Business',
    description:
      'We are interested in long-term partnerships rather than one-time transactions.',
  },
  {
    number: 9,
    title: 'Diversified Business Vision',
    description:
      'Our business model allows us to operate across multiple sectors and identify new opportunities for our customers and partners.',
  },
] as const
