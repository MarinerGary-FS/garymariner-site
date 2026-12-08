import type { Metadata } from 'next'
import { SocialStage } from '@/components/flagship/SocialStage'

export const metadata: Metadata = {
  keywords: [],
  title: 'Gary L. Mariner II · Links',
  description: 'Mariner Nexus, Austell Plaza, the Undugu Foundation and where to follow along.',
  openGraph: {
    title: 'Gary L. Mariner II · Links',
    description: 'Mariner Nexus, Austell Plaza, the Undugu Foundation and where to follow along.',
    url: 'https://www.garymariner.com/social',
    siteName: 'Gary L. Mariner II',
    type: 'website',
    images: [{ url: '/og-image.png', width: 600, height: 600 }],
  },
  twitter: {
    card: 'summary',
    title: 'Gary L. Mariner II · Links',
    description: 'Mariner Nexus, Austell Plaza, the Undugu Foundation and where to follow along.',
  },
}

export default function SocialPage() {
  return <SocialStage />
}
