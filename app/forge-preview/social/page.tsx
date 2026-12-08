import type { Metadata } from 'next'
import { SocialSheet } from '@/components/flagship/SocialSheet'

// Review route for the blueprint link-in-bio page. Replaces /social only on approval.
export const metadata: Metadata = {
  title: 'Gary L. Mariner II · Links',
  description: 'Mariner Nexus, Austell Plaza, the Undugu Foundation and where to follow along.',
  keywords: [],
  robots: { index: false, follow: false, nocache: true },
}

export default function SocialPreviewPage() {
  return <SocialSheet />
}
