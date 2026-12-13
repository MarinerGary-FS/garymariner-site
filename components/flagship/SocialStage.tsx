'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'
import { garyContact, portrait } from '@/lib/vcard'
import { FinLight } from './FinLight'
import s from './social-stage.module.css'

const routes = [
  { name: 'Austell Plaza, Inc.', href: 'https://www.austellplazainc.com/', event: 'austell_plaza_click' },
  { name: 'Undugu Foundation', href: 'https://www.undugu.org/', event: 'undugu_click' },
]

const follow = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/gary-mariner-ii/' },
  { name: 'Instagram', href: 'https://www.instagram.com/theleodynasty/' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@theleodynasty' },
]

const out = { target: '_blank', rel: 'noopener noreferrer' } as const
const track = (event: string, label: string, href: string) => () => trackEvent({ event, label, href })

// Link-in-bio, as simple as the business card: portrait in a brief light,
// one red action, a short list of routes. Usable the moment it opens.
export function SocialStage() {
  return (
    <div className={s.root}>
      <FinLight variant="brief" />
      <div className={s.room}>
        <header className={s.mast}>
          <Link href="/">Gary Mariner</Link>
          <span>Where to find me.</span>
        </header>

        <main className={s.hero}>
          <div className={s.portrait}>
            <Image
              src={portrait.src}
              alt={portrait.alt}
              width={portrait.width}
              height={portrait.height}
              priority
              sizes="(min-width: 960px) 46vw, 100vw"
            />
          </div>
          <div className={s.identity}>
            <p className={s.kicker}>Architect &amp; builder</p>
            <h1 className={s.name}>
              Gary L.<span>Mariner II</span>
            </h1>
            <p className={s.lead}>{garyContact.role}, {garyContact.organization}.</p>

            <div className={s.threshold}>
              <a
                className={s.primary}
                href="https://www.marinernexus.com/"
                {...out}
                onClick={track('social_enter_nexus_click', 'Mariner Nexus', 'https://www.marinernexus.com/')}
              >
                <span>Enter Mariner Nexus</span>
                <ArrowUpRight size={20} aria-hidden="true" />
              </a>
              <nav aria-label="Links" className={s.paths}>
                {routes.map((r) => (
                  <a key={r.name} href={r.href} {...out} onClick={track(r.event, r.name, r.href)}>
                    {r.name} <ArrowUpRight size={18} aria-hidden="true" />
                  </a>
                ))}
                <a href="/contact" onClick={track('social_contact_click', 'Begin a conversation', '/contact')}>
                  Begin a conversation <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </nav>
            </div>

            <div className={s.utility}>
              {follow.map((f) => (
                <a key={f.name} href={f.href} {...out} onClick={track(`${f.name.toLowerCase()}_click`, f.name, f.href)}>
                  {f.name}
                </a>
              ))}
              <a
                href={garyContact.vcardPath}
                download="Gary-Mariner.vcf"
                onClick={track('social_save_contact_click', 'Save my contact', garyContact.vcardPath)}
              >
                <ArrowDown size={14} aria-hidden="true" /> Save contact
              </a>
            </div>
          </div>
        </main>

        <footer className={s.foot}>
          <span>© Gary L. Mariner II</span>
          <span>Atlanta</span>
        </footer>
      </div>
    </div>
  )
}
