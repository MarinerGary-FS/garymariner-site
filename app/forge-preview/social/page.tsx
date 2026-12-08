import type { Metadata } from 'next'
import { SocialStage } from '@/components/flagship/SocialStage'

// Review route for the link-in-bio page. Replaces /social only on approval.
export const metadata: Metadata = {
  title: 'Gary L. Mariner II · Links',
  description: 'Mariner Nexus, Austell Plaza, the Undugu Foundation and where to follow along.',
  keywords: [],
  robots: { index: false, follow: false, nocache: true },
}

export default function SocialPreviewPage() {
  return <SocialStage />
}
