import type { MetadataRoute } from 'next'
import { NAV_ITEMS, SITE_URL } from '@/content/site'

/**
 * Derived from NAV_ITEMS, so adding a page to the nav adds it here too.
 * lastModified is deliberately omitted — a build-time timestamp would claim
 * every page changed on every deploy.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return NAV_ITEMS.map((item) => ({
    url: item.href === '/' ? SITE_URL : `${SITE_URL}${item.href}`,
    changeFrequency: 'monthly' as const,
    priority: item.href === '/' ? 1 : 0.8,
  }))
}
