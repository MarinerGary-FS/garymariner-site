import type { Metadata } from 'next'
import { FlagshipExperience } from '@/components/flagship/FlagshipExperience'

const description = 'Between vision and execution is where transformation either lives or collapses.'

export const metadata: Metadata = {
  title: 'Gary L. Mariner II',
  description,
  keywords: [],
  openGraph: {
    title: 'Gary L. Mariner II',
    description,
    url: 'https://www.garymariner.com',
    siteName: 'Gary L. Mariner II',
    type: 'website',
    images: [{ url: '/og-image.png', width: 600, height: 600, alt: 'Gary L. Mariner II' }],
  },
  twitter: {
    card: 'summary',
    title: 'Gary L. Mariner II',
    description,
    images: ['/og-image.png'],
  },
}

export default function HomePage() {
  return <FlagshipExperience />
}
