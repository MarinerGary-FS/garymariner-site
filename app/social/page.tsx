import { pageMeta } from '@/lib/site-meta'
import { SocialStage } from '@/components/flagship/SocialStage'

export const metadata = pageMeta({
  path: '/social',
  title: 'Gary L. Mariner II · Links',
  description: 'Mariner Nexus, Austell Plaza, the Undugu Foundation and where to follow along.',
})

export default function SocialPage() {
  return <SocialStage />
}
