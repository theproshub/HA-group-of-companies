import type { Metadata } from 'next'
import { Archivo, DM_Mono } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  CONTACT,
  SOCIALS,
} from '@/content/site'
import { toTelHref } from '@/lib/phone'
import './globals.css'

const archivo = Archivo({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-archivo',
})

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-dm-mono',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Sourcing & Supply in Liberia`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'sourcing agent Liberia',
    'procurement Monrovia',
    'import from China to Liberia',
    'supply company Liberia',
    'H & A Group of Companies',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Sourcing & Supply in Liberia`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} — Sourcing & Supply in Liberia`,
    description: SITE_DESCRIPTION,
  },
  robots: { index: true, follow: true },
}

const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  email: CONTACT.email,
  telephone: toTelHref(CONTACT.primaryPhone.display).replace('tel:', ''),
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Central New Matadi, Sinkor',
    addressLocality: 'Monrovia',
    addressCountry: 'LR',
  },
  sameAs: SOCIALS.map((social) => social.href),
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${archivo.variable} ${dmMono.variable}`}
    >
      <body>
        {/* Locally-constructed object, no user input, so no injection surface. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }}
        />
        <a
          href="#main"
          className="bg-stamp text-stamp-ink data sr-only px-4 text-xs tracking-widest uppercase focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:inline-flex focus:min-h-11 focus:items-center"
        >
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
