export type Value = { name: string; description: string }

export const VALUES: readonly Value[] = [
  {
    name: 'Integrity',
    description:
      'We conduct our business with honesty, transparency and accountability. We believe that trust is the foundation of every successful business relationship.',
  },
  {
    name: 'Reliability',
    description:
      'We take our commitments seriously and strive to deliver what we promise, when we promise it.',
  },
  {
    name: 'Quality',
    description:
      'We prioritize quality in our products, services, suppliers and business processes.',
  },
  {
    name: 'Customer Focus',
    description:
      'Our customers are at the center of our business. We seek to understand their needs and provide solutions that create genuine value.',
  },
  {
    name: 'Professionalism',
    description:
      'We approach every engagement with discipline, respect, efficiency and professionalism.',
  },
  {
    name: 'Innovation',
    description:
      'We continuously explore new ideas, technologies, markets and business models.',
  },
  {
    name: 'Partnership',
    description:
      'We believe sustainable growth comes from building strong relationships with customers, suppliers, institutions and strategic partners.',
  },
  {
    name: 'Impact',
    description:
      'We seek to build businesses that do more than generate profit. We aim to create economic opportunities and contribute positively to the communities and markets we serve.',
  },
] as const
