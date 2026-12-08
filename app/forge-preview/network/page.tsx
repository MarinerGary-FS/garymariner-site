import type { Metadata } from 'next'
import { NetworkSheet } from '@/components/flagship/NetworkSheet'

// Review route for the blueprint business-card page. Replaces /network only on approval.
export const metadata: Metadata = {
  title: 'Gary L. Mariner II · Save my contact',
  description: 'Good to meet you. Save my contact and keep the conversation going.',
  keywords: [],
  robots: { index: false, follow: false, nocache: true },
}

export default function NetworkPreviewPage() {
  return <NetworkSheet />
}
