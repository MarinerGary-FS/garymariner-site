'use client'

import Image from 'next/image'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'
import { FinLight } from './FinLight'
import s from './social-stage.module.css'

type Route = { eyebrow: string; name: string; note: string; href: string; event: string }

const work: Route[] = [
  {
    eyebrow: 'Systems & infrastructure',
    name: 'Mariner Nexus',
    note: 'Systems architecture, automation, business intelligence platforms, executive dashboards and advanced web experiences.',
    href: 'https://www.marinernexus.com/',
    event: 'mariner_nexus_click',
  },
  {
    eyebrow: 'Commercial real estate',
    name: 'Austell Plaza, Inc.',
    note: 'An established shopping center on Austell Road, and the daily work of asset management, partnerships and operations.',
    href: 'https://www.austellplazainc.com/',
    event: 'austell_plaza_click',
  },
  {
    eyebrow: 'An independent organization',
    name: 'Undugu Foundation',
    note: 'Brotherhood, personal development, leadership, meaningful dialogue and collective growth.',
    href: 'https://www.undugu.org/',
    event: 'undugu_click',
  },
]

const follow = [
  { name: 'LinkedIn', handle: 'Gary Mariner II', href: 'https://www.linkedin.com/in/gary-mariner-ii/' },
  { name: 'Instagram', handle: '@theleodynasty', href: 'https://www.instagram.com/theleodynasty/' },
  { name: 'TikTok', handle: '@theleodynasty', href: 'https://www.tiktok.com/@theleodynasty' },
]

const proof = [
  { value: '500 → 4,000', label: 'Digital Harmony customers' },
  { value: '$75K → $130K', label: 'Monthly revenue' },
  { value: '70%', label: 'Less live-agent dependence' },
]

const out = { target: '_blank', rel: 'noopener noreferrer' } as const
const track = (event: string, label: string, href: string) => () => trackEvent({ event, label, href })

// Link-in-bio: a large portrait standing in the light, then every route,
// all of it usable the moment the page opens.
export function SocialStage() {
  return (
    <div className={s.root}>
      <header className={s.hero}>
        <FinLight variant="brief" />
        <div className={s.portrait}>
          <Image
            src="/images/gary-portrait.jpg"
            alt="Gary L. Mariner II"
            width={2048}
            height={3072}
            priority
            sizes="(min-width: 960px) 46vw, 100vw"
          />
        </div>
        <div className={s.identity}>
          <p className={s.kicker}>Architect &amp; builder</p>
          <h1 className={s.name}>
            Gary L.<span>Mariner II</span>
          </h1>
          <p className={s.lead}>Founder and lead systems architect, Mariner Nexus.</p>
          <p className={s.sub}>Commercial real estate. Brotherhood and leadership with the Undugu Foundation.</p>
          <div className={s.actions}>
            <a
              className={s.primary}
              href="https://www.marinernexus.com/"
              {...out}
              onClick={track('social_enter_nexus_click', 'Mariner Nexus', 'https://www.marinernexus.com/')}
            >
              <span>Enter Mariner Nexus</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a
              className={s.secondary}
              href="/gary-mariner.vcf"
              download="Gary-Mariner.vcf"
              onClick={track('social_save_contact_click', 'Save my contact', '/gary-mariner.vcf')}
            >
              <span>Save my contact</span>
              <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <main className={s.body}>
        <section aria-label="Selected proof" className={s.proof}>
          {proof.map((p) => (
            <div key={p.label}>
              <p className={s.proofValue}>{p.value}</p>
              <p className={s.proofLabel}>{p.label}</p>
            </div>
          ))}
        </section>

        <nav aria-label="Links">
          <h2 className={s.group}>The work</h2>
          <ul className={s.cards}>
            {work.map((r) => (
              <li key={r.name}>
                <a className={s.card} href={r.href} {...out} onClick={track(r.event, r.name, r.href)}>
                  <span className={s.cardEyebrow}>{r.eyebrow}</span>
                  <span className={s.cardName}>
                    {r.name}
                    <ArrowUpRight size={20} aria-hidden="true" />
                  </span>
                  <span className={s.cardNote}>{r.note}</span>
                </a>
              </li>
            ))}
          </ul>

          <h2 className={s.group}>Follow along</h2>
          <ul className={s.follow}>
            {follow.map((f) => (
              <li key={f.name}>
                <a className={s.chip} href={f.href} {...out} onClick={track(`${f.name.toLowerCase()}_click`, f.name, f.href)}>
                  <span>{f.name}</span>
                  <span className={s.handle}>{f.handle}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>

          <h2 className={s.group}>Talk</h2>
          <ul className={s.follow}>
            <li>
              <a className={s.chip} href="/contact" onClick={track('social_contact_click', 'Begin a conversation', '/contact')}>
                <span>Begin a conversation</span>
                <span className={s.handle}>Start with the problem</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a className={s.chip} href="/forge-preview/flagship">
                <span>The full site</span>
                <span className={s.handle}>GaryMariner.com</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </nav>
      </main>

      <footer className={s.foot}>
        <span>© Gary L. Mariner II</span>
        <span>Atlanta</span>
      </footer>
    </div>
  )
}
