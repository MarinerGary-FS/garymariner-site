import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { FlagshipExperience } from '@/components/flagship/FlagshipExperience'

// Isolated review route for the flagship candidate. Not linked from the live
// site and excluded from search engines.
export const metadata: Metadata = {
  title: 'Gary L. Mariner II',
  description: 'Between vision and execution is where transformation either lives or collapses.',
  keywords: [],
  openGraph: {
    title: 'Gary L. Mariner II',
    description: 'Between vision and execution is where transformation either lives or collapses.',
  },
  twitter: {
    title: 'Gary L. Mariner II',
    description: 'Between vision and execution is where transformation either lives or collapses.',
  },
  robots: { index: false, follow: false, nocache: true },
}

export default function FlagshipPreviewPage() {
  // Review route: exists on preview deployments only, never in production.
  if (process.env.VERCEL_ENV === 'production') notFound()
  return <FlagshipExperience />
}
