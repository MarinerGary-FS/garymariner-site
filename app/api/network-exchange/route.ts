import { NextResponse } from 'next/server'
import { exchangeRecipient, validateExchange, type ExchangeDraft } from '@/lib/network-exchange-handoff'
import { captureEmail } from '@/lib/network-capture'

export const runtime = 'nodejs'

// Very small per-instance throttle. The form is for people met in person, so a
// handful of sends per address per hour is plenty.
const recent = new Map<string, number[]>()
function throttled(key: string) {
  const now = Date.now()
  const hits = (recent.get(key) ?? []).filter((t) => now - t < 3_600_000)
  hits.push(now)
  recent.set(key, hits)
  return hits.length > 5
}

export async function POST(request: Request) {
  const key = process.env.RESEND_API_KEY
  if (!key) return NextResponse.json({ ok: false, reason: 'not-configured' }, { status: 503 })

  let body: Partial<ExchangeDraft> & { website?: string; elapsed?: number }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, reason: 'invalid' }, { status: 400 })
  }

  // Honeypot and a minimum fill time quietly drop most automated posts.
  if (body.website || (typeof body.elapsed === 'number' && body.elapsed < 2500)) {
    return NextResponse.json({ ok: true })
  }

  const { value, errors } = validateExchange({
    name: String(body.name ?? ''),
    email: String(body.email ?? ''),
    phone: String(body.phone ?? ''),
    context: String(body.context ?? ''),
  })
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, reason: 'invalid', errors }, { status: 422 })

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (throttled(ip)) return NextResponse.json({ ok: false, reason: 'busy' }, { status: 429 })

  const metOn = new Date().toLocaleDateString('en-US', { timeZone: 'America/New_York', dateStyle: 'long' })
  const mail = captureEmail(value, metOn)
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.NETWORK_MAIL_FROM || 'GaryMariner.com <onboarding@resend.dev>',
      to: [process.env.NETWORK_MAIL_TO || exchangeRecipient],
      reply_to: [value.email],
      subject: mail.subject,
      text: mail.text,
      attachments: [
        { filename: `${value.name.replace(/[^\w -]/g, '').trim() || 'contact'}.vcf`, content: Buffer.from(mail.vcard).toString('base64') },
      ],
    }),
  })
  if (!res.ok) {
    console.error('network-exchange send failed', res.status, await res.text().catch(() => ''))
    return NextResponse.json({ ok: false, reason: 'send-failed' }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
