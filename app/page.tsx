import { pageMeta } from '@/lib/site-meta'
import { FlagshipExperience } from '@/components/flagship/FlagshipExperience'

const description = 'Between vision and execution is where transformation either lives or collapses.'

export const metadata = pageMeta({
  path: '/',
  title: 'Gary L. Mariner II · Founder and lead systems architect, Mariner Nexus',
  description,
})

export default function HomePage() {
  return (
    <main>
      <FlagshipExperience />
    </main>
  )
}
