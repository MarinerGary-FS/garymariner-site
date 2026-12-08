'use client'

import { useRef, useState } from 'react'
import { NetworkExchange } from '@/components/network/NetworkExchange'
import { shareNetworkLink, networkUrl } from '@/components/network/NetworkingPortal'
import { emptyExchangeDraft, type ExchangeDraft } from '@/lib/network-exchange-handoff'
import { ConnectMast, ConnectRoot, IndexGroup, Plate } from './ConnectParts'
import s from './connect.module.css'

const networkEmailHref = `mailto:gary.mariner@gmail.com?subject=${encodeURIComponent('Great connecting — Gary Mariner')}`

const exchangeTheme = {
  styles: {
    exchangeContent: s.exchangeContent,
    exchangeForm: s.exchangeForm,
    exchangePrivacy: s.exchangePrivacy,
    field: s.field,
    fieldError: s.fieldError,
    errorSummary: s.errorSummary,
    exchangeActions: s.exchangeActions,
  },
  primary: s.primary,
  secondary: s.secondary,
}

type Panel = 'exchange' | 'social' | null

// The business card: opened on a phone in person. One job first, saving the
// contact; everything else is a quiet second step.
export function NetworkSheet() {
  const [panel, setPanel] = useState<Panel>(null)
  const [invitation, setInvitation] = useState(true)
  const [draft, setDraft] = useState<ExchangeDraft>({ ...emptyExchangeDraft })
  const [message, setMessage] = useState('')
  const [manual, setManual] = useState(false)
  const [sharing, setSharing] = useState(false)
  const addressRef = useRef<HTMLInputElement>(null)

  async function share() {
    if (sharing) return
    setSharing(true)
    setMessage('')
    const outcome = await shareNetworkLink({
      share: navigator.share ? (data) => navigator.share(data) : undefined,
      writeText: navigator.clipboard?.writeText ? (v) => navigator.clipboard.writeText(v) : undefined,
    })
    setSharing(false)
    if (outcome === 'copied') setMessage('Link copied. You can paste it into a message.')
    if (outcome === 'manual') {
      setManual(true)
      setMessage('Sharing is unavailable here. Select and copy the address below.')
    }
  }

  async function copy() {
    const outcome = await shareNetworkLink({
      writeText: navigator.clipboard?.writeText ? (v) => navigator.clipboard.writeText(v) : undefined,
    })
    setManual(outcome !== 'copied')
    setMessage(outcome === 'copied' ? 'Link copied. You can paste it into a message.' : 'Select and copy the address below.')
  }

  return (
    <ConnectRoot>
      <main className={s.sheet}>
        <ConnectMast right="Let’s stay connected" />

        <div className={s.copy}>
          <p className={s.kicker}>Good to meet you</p>
          <h1 className={s.name}>
            Gary L.<span>Mariner II</span>
          </h1>
          <p className={s.lead}>Father. Husband. Builder.</p>
          <p className={s.sub}>Technology, ideas &amp; good conversation.</p>

          <div className={s.actions}>
            <a
              href="/network/gary-mariner.vcf"
              download="Gary-Mariner.vcf"
              className={s.primary}
              aria-expanded={panel === 'exchange'}
              aria-controls="network-exchange"
              onClick={() => {
                setInvitation(true)
                setPanel('exchange')
              }}
            >
              <span>Save my contact</span>
              <span aria-hidden="true">↓</span>
            </a>

            {panel === 'exchange' ? (
              <section id="network-exchange" className={s.panel} aria-labelledby="exchange-title">
                <div className={s.panelHead}>
                  <h2 id="exchange-title" className={s.panelTitle}>
                    {invitation ? 'Keep the conversation going.' : 'Exchange details'}
                  </h2>
                  <button type="button" className={s.close} onClick={() => setPanel(null)}>
                    Close
                  </button>
                </div>
                <NetworkExchange
                  theme={exchangeTheme}
                  invitation={invitation}
                  onExchange={() => setInvitation(false)}
                  onDismiss={() => setPanel(null)}
                  draft={draft}
                  onDraft={setDraft}
                />
              </section>
            ) : null}
          </div>

          <div className={s.index} style={{ marginTop: '1.8rem' }}>
            <IndexGroup
              label="Connect"
              rows={[
                { code: 'C-01', name: 'LinkedIn', note: 'Gary Mariner II', href: 'https://www.linkedin.com/in/gary-mariner-ii/' },
                { code: 'C-02', name: 'Instagram', note: '@theleodynasty', href: 'https://www.instagram.com/theleodynasty/' },
                { code: 'C-03', name: 'TikTok', note: '@theleodynasty', href: 'https://www.tiktok.com/@theleodynasty' },
                { code: 'C-04', name: 'Mariner Nexus', note: 'Systems architecture and digital infrastructure', href: 'https://www.marinernexus.com/start' },
              ]}
            />
          </div>

          <div className={s.utility}>
            <button type="button" className={s.link} onClick={share} disabled={sharing}>
              {sharing ? 'Sharing…' : 'Share this card'}
            </button>
            <button type="button" className={s.link} onClick={copy}>
              Copy link
            </button>
            <a className={s.link} href={networkEmailHref}>
              Prefer email?
              <span className={s.srOnly}> Opens your email app; you send the message yourself.</span>
            </a>
          </div>
          <p role="status" aria-atomic="true" className={s.status}>
            {message}
          </p>
          {manual ? (
            <div className={s.manual}>
              <label htmlFor="network-address">Card address</label>
              <input
                id="network-address"
                ref={addressRef}
                type="url"
                value={networkUrl}
                readOnly
                onFocus={(e) => e.currentTarget.select()}
              />
            </div>
          ) : null}
        </div>

        <Plate priority />
      </main>
      <footer className={s.foot}>
        <span>© Gary L. Mariner II</span>
        <span>No automatic collection. Just connection.</span>
      </footer>
    </ConnectRoot>
  )
}
