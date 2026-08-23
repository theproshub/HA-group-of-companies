export type Project = {
  id: string
  title: string
  client: string
  location: string
  scope: string
  deliverables: readonly string[]
  status: string
  role: string
}

export const PROJECTS: readonly Project[] = [
  {
    id: '01',
    title: 'School Supplies Sourcing & Supply',
    client: 'Monrovia International Company',
    location: 'Liberia',
    scope:
      'Supply of stationery and school supplies to Rivercess and Rivergee Counties.',
    deliverables: [
      'School bags',
      'Books',
      'Teaching materials',
      'Other educational supplies',
    ],
    status: 'Ongoing',
    role: 'H & A is responsible for coordinating sourcing, procurement, supplier engagement, quality considerations and delivery of the required materials.',
  },
] as const

export const PROJECTS_INTRO =
  'H & A Group of Companies is building a portfolio of projects that demonstrate our capacity to provide sourcing, procurement and supply solutions.'
