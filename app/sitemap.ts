import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/site-meta'

// /network is a private business card (noindex), so it stays out.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${siteUrl}/contact`, changeFrequency: 'yearly', priority: 0.8 },
    { url: `${siteUrl}/social`, changeFrequency: 'monthly', priority: 0.6 },
  ]
}
