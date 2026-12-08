'use client'

import { trackEvent } from '@/lib/analytics'
import { ConnectMast, ConnectRoot, IndexGroup, Plate } from './ConnectParts'
import s from './connect.module.css'

const track = (event: string, label: string, href: string) => () => trackEvent({ event, label, href })

// Link-in-bio sheet: identity in one glance, then an index of every route.
export function SocialSheet() {
  return (
    <ConnectRoot>
      <main className={s.sheet}>
        <ConnectMast right="Links" />

        <div className={s.copy}>
          <p className={s.kicker}>Architect &amp; builder</p>
          <h1 className={s.name}>
            Gary L.<span>Mariner II</span>
          </h1>
          <p className={s.lead}>Founder and lead systems architect, Mariner Nexus.</p>
          <p className={s.sub}>
            Commercial real estate operations. Brotherhood and leadership with the Undugu
            Foundation.
          </p>
          <p className={s.quote}>
            Between vision and execution is where transformation either lives or collapses.
          </p>

          <div className={s.actions}>
            <a
              href="/gary-mariner.vcf"
              download="Gary-Mariner.vcf"
              className={s.primary}
              onClick={track('social_save_contact_click', 'Save my contact', '/gary-mariner.vcf')}
            >
              <span>Save my contact</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>

          <nav aria-label="Links" className={s.index} style={{ marginTop: '2.2rem' }}>
            <IndexGroup
              label="The work"
              rows={[
                {
                  code: 'W-01',
                  name: 'Mariner Nexus',
                  note: 'Systems architecture and digital infrastructure',
                  href: 'https://www.marinernexus.com/',
                  onClick: track('mariner_nexus_click', 'Mariner Nexus', 'https://www.marinernexus.com/'),
                },
                {
                  code: 'W-02',
                  name: 'Austell Plaza, Inc.',
                  note: 'Commercial real estate ownership',
                  href: 'https://www.austellplazainc.com/',
                  onClick: track('austell_plaza_click', 'Austell Plaza, Inc.', 'https://www.austellplazainc.com/'),
                },
                {
                  code: 'W-03',
                  name: 'Undugu Foundation',
                  note: 'Brotherhood, leadership and dialogue',
                  href: 'https://www.undugu.org/',
                  onClick: track('undugu_click', 'Undugu Foundation', 'https://www.undugu.org/'),
                },
              ]}
            />
            <IndexGroup
              label="Follow"
              rows={[
                {
                  code: 'F-01',
                  name: 'LinkedIn',
                  note: 'Gary Mariner II',
                  href: 'https://www.linkedin.com/in/gary-mariner-ii/',
                  onClick: track('linkedin_click', 'LinkedIn', 'https://www.linkedin.com/in/gary-mariner-ii/'),
                },
                {
                  code: 'F-02',
                  name: 'Instagram',
                  note: '@theleodynasty',
                  href: 'https://www.instagram.com/theleodynasty/',
                  onClick: track('instagram_click', 'Instagram', 'https://www.instagram.com/theleodynasty/'),
                },
                {
                  code: 'F-03',
                  name: 'TikTok',
                  note: '@theleodynasty',
                  href: 'https://www.tiktok.com/@theleodynasty',
                  onClick: track('tiktok_click', 'TikTok', 'https://www.tiktok.com/@theleodynasty'),
                },
              ]}
            />
            <IndexGroup
              label="Talk"
              rows={[
                {
                  code: 'T-01',
                  name: 'Begin a conversation',
                  note: 'Start with the problem, not the tool.',
                  href: '/contact',
                  onClick: track('social_contact_click', 'Begin a conversation', '/contact'),
                },
                {
                  code: 'T-02',
                  name: 'Enter the full site',
                  href: '/forge-preview/flagship',
                },
              ]}
            />
          </nav>
        </div>

        <Plate priority />
      </main>
      <footer className={s.foot}>
        <span>© Gary L. Mariner II</span>
        <span>Atlanta</span>
      </footer>
    </ConnectRoot>
  )
}
