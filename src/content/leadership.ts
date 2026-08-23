export type Founder = {
  name: string
  credentials: string
  role: string
  initials: string
  bio: string
  responsibilities: readonly string[]
}

export const FOUNDERS: readonly Founder[] = [
  {
    name: 'Amuchien Deng Neeply',
    credentials: 'BSc, MSc Candidate',
    role: 'Founder & Chief Administrative Officer (CAO)',
    initials: 'AN',
    bio: 'Amuchien Deng Neeply is a co-founder of H & A Group of Companies and serves as the company’s Chief Administrative Officer. As a founder, he contributes to the company’s long-term strategic direction and development.',
    responsibilities: [
      'Administration',
      'Financial coordination',
      'Corporate documentation',
      'Strategic planning',
      'Business development',
      'Organizational management',
      'Partnerships and growth initiatives',
    ],
  },
  {
    name: 'Horku P. Yansine',
    credentials: 'BSc, MSc Candidate',
    role: 'Founder & Chief Operations Officer (COO)',
    initials: 'HY',
    bio: 'Horku P. Yansine is a co-founder of H & A Group of Companies and serves as the company’s Chief Operations Officer. As a founder, he works closely with the CAO to ensure that H & A’s strategic objectives are translated into effective business operations.',
    responsibilities: [
      'Procurement',
      'Sourcing',
      'Supplier coordination',
      'Logistics',
      'Quality-control coordination',
      'Project execution',
      'Operational management',
    ],
  },
] as const

export const JOINT_LEADERSHIP = {
  intro:
    'H & A is jointly led by its two founders. The CAO and COO maintain distinct areas of responsibility while working together on:',
  areas: [
    'Corporate strategy',
    'Major contracts',
    'Strategic partnerships',
    'Business expansion',
    'Major investments',
    'New business opportunities',
    'Organizational development',
  ],
  philosophy: 'Lead together. Execute with clarity. Grow with purpose.',
} as const
