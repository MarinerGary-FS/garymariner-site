import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { EventTracker } from '@/components/analytics/EventTracker'
import './globals.css'
import './fonts.css'

export const metadata: Metadata = {
  title: 'Gary L. Mariner II',
  description:
    'Between vision and execution is where transformation either lives or collapses.',
  keywords: [],
  openGraph: {
    title: 'Gary L. Mariner II',
    description:
      'Between vision and execution is where transformation either lives or collapses.',
    url: 'https://garymariner.com',
    siteName: 'Gary L. Mariner II',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 600,
        height: 600,
        alt: 'Gary L. Mariner II',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'Gary L. Mariner II',
    description:
      'Between vision and execution is where transformation either lives or collapses.',
    images: ['/og-image.png'],
  },
  metadataBase: new URL('https://garymariner.com'),
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/newsreader-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/ibm-plex-sans-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="bg-background text-white font-sans antialiased">
        <EventTracker />
        <main>{children}</main>
        {/* Cal.com embed — loaded after interactive, no layout impact */}
        <Script
          id="cal-embed"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function (C, A, L) {
                let p = function (a, ar) { a.q.push(ar); };
                let d = C.document;
                C.Cal = C.Cal || function () {
                  let cal = C.Cal;
                  let ar = arguments;
                  if (!cal.loaded) {
                    cal.ns = {};
                    cal.q = cal.q || [];
                    d.head.appendChild(d.createElement("script")).src = A;
                    cal.loaded = true;
                  }
                  if (ar[0] === L) {
                    const api = function () { p(api, arguments); };
                    const namespace = ar[1];
                    api.q = api.q || [];
                    if (typeof namespace === "string") {
                      cal.ns[namespace] = cal.ns[namespace] || api;
                      p(cal.ns[namespace], ar);
                      p(cal, ["initNamespace", namespace]);
                    } else p(cal, ar);
                    return;
                  }
                  p(cal, ar);
                };
              })(window, "https://app.cal.com/embed/embed.js", "init");
              Cal("init", { origin: "https://cal.com" });
            `,
          }}
        />
      </body>
    </html>
  )
}
