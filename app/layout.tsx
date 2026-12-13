import type { Metadata, Viewport } from 'next'
import { EventTracker } from '@/components/analytics/EventTracker'
import { garyContact } from '@/lib/vcard'
import { shareImage, siteUrl } from '@/lib/site-meta'
import './globals.css'
import './fonts.css'

const title = `${garyContact.name} · ${garyContact.role}, ${garyContact.organization}`
const description =
  'Gary L. Mariner II translates vision into working systems for people: Mariner Nexus, Austell Plaza, Inc. and the Undugu Foundation.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: garyContact.name,
    type: 'website',
    images: [shareImage],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [shareImage.url],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#04091A',
}

// Each page owns its <main> landmark; the layout only provides the document.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/newsreader-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/ibm-plex-sans-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="bg-background text-white font-sans antialiased">
        <EventTracker />
        {children}
      </body>
    </html>
  )
}
