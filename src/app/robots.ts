import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/content/site'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}

// Built once at build time (required for the Cloudflare static export).
export const dynamic = 'force-static'
