import type { Metadata } from 'next'

// garymariner.com redirects to www on Vercel, so www is the one canonical host.
export const siteUrl = 'https://www.garymariner.com'

export const shareImage = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Gary L. Mariner II, founder and lead systems architect, Mariner Nexus',
}

/** Per-page metadata with a canonical URL and a large share card. */
export function pageMeta({ path, title, description, index = true }: { path: string; title: string; description: string; index?: boolean }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    ...(index ? {} : { robots: { index: false, follow: false } }),
    openGraph: { title, description, url: path, siteName: 'Gary L. Mariner II', type: 'website', images: [shareImage] },
    twitter: { card: 'summary_large_image', title, description, images: [shareImage.url] },
  }
}
