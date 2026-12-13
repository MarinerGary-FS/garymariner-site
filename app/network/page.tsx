import { pageMeta } from '@/lib/site-meta'
import { NetworkingPortal } from '@/components/network/NetworkingPortal'

export const metadata = pageMeta({
  path: '/network',
  title: 'Gary L. Mariner II · Good to meet you',
  description: 'Save Gary L. Mariner II\u2019s contact, or leave your details so he can follow up.',
  index: false,
})

export default function NetworkPage() {
  return (
    <main>
      <NetworkingPortal tone="flagship" />
    </main>
  )
}
