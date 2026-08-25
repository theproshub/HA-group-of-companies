export type NavItem = {
  href: string
  label: string
}

export type PhoneNumber = {
  display: string
  whatsapp: boolean
}

export type SocialLink = {
  platform: 'Facebook' | 'Instagram' | 'LinkedIn'
  handle: string
  href: string
}

export const SITE_NAME = 'H & A Group of Companies'
export const SITE_SHORT_NAME = 'H & A'

/**
 * Resolved at build time, server-side only (sitemap.ts, robots.ts, layout.tsx).
 * Hard-coding a domain that does not exist yet would publish a sitemap, canonical
 * URLs, OG tags and JSON-LD all pointing at nothing.
 *
 * Order: an explicit NEXT_PUBLIC_SITE_URL wins, so setting that one variable is
 * all a real domain needs. Otherwise Vercel's own production or preview URL is
 * used, and local development falls back to localhost.
 */
function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL
  if (process.env.VERCEL_ENV === 'production' && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  }
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`
  return 'http://localhost:3000'
}

export const SITE_URL = resolveSiteUrl()

export const TAGLINE = 'Connecting Global Markets with Local Opportunities'

export const SECTORS_LINE =
  'Sourcing • Supply • Agriculture • Apparel • Rentals • Business Solutions'

export const VALUES_LINE =
  'Integrity | Reliability | Quality | Partnership | Innovation | Impact'

export const SITE_DESCRIPTION =
  'H & A Group of Companies is a Liberian business group connecting local markets with global opportunities through international sourcing and supply, agriculture, apparel, rentals and business solutions.'

export const NAV_ITEMS: readonly NavItem[] = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/what-we-do', label: 'What We Do' },
  { href: '/sourcing', label: 'Sourcing' },
  { href: '/industries', label: 'Industries' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
] as const

export const CONTACT = {
  headOffice: 'Central New Matadi, Sinkor, Monrovia, Liberia',
  sourcingOperations: 'Liberia | China | International Markets',
  email: 'horkuamuchien@gmail.com',
  primaryPhone: { display: '+231 77 616 1950', whatsapp: true },
  otherPhones: [
    { display: '+231 88 646 5673', whatsapp: true },
    { display: '+231 77 875 2879', whatsapp: false },
    { display: '+231 88 154 1605', whatsapp: false },
  ],
  whatsappMessage: 'Hello H & A Group of Companies, I would like to make an inquiry.',
} as const satisfies {
  headOffice: string
  sourcingOperations: string
  email: string
  primaryPhone: PhoneNumber
  otherPhones: readonly PhoneNumber[]
  whatsappMessage: string
}

/**
 * The company profile names these accounts but gives no URLs. These are the
 * best-guess handles and MUST be confirmed by the client before launch.
 * Tracked as an open item in the spec.
 */
export const SOCIALS: readonly SocialLink[] = [
  {
    platform: 'Facebook',
    handle: 'H&A Group of Companies',
    href: 'https://www.facebook.com/HAGroupofCompanies',
  },
  {
    platform: 'Instagram',
    handle: 'H&A Group of Companies',
    href: 'https://www.instagram.com/hagroupofcompanies',
  },
  {
    platform: 'LinkedIn',
    handle: '@HAGC',
    href: 'https://www.linkedin.com/company/hagc',
  },
] as const
