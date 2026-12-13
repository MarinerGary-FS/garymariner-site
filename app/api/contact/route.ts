import { NextResponse } from 'next/server'
import { inquiryEmail, validateInquiry, type Inquiry } from '@/lib/contact-inquiry'
import { exchangeRecipient } from '@/lib/network-exchange-handoff'

export const runtime = 'nodejs'

// Small per-instance throttle; enough to blunt a burst from one address.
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

  let body: Partial<Inquiry> & { website?: string; elapsed?: number }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, reason: 'invalid' }, { status: 400 })
  }

  // Honeypot and a minimum fill time quietly drop most automated posts.
  if (body.website || (typeof body.elapsed === 'number' && body.elapsed < 2500)) {
    return NextResponse.json({ ok: true })
  }

  const { value, errors } = validateInquiry({
    name: String(body.name ?? ''),
    email: String(body.email ?? ''),
    company: String(body.company ?? ''),
    message: String(body.message ?? ''),
  })
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, reason: 'invalid', errors }, { status: 422 })

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (throttled(ip)) return NextResponse.json({ ok: false, reason: 'busy' }, { status: 429 })

  const mail = inquiryEmail(value)
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.NETWORK_MAIL_FROM || 'GaryMariner.com <onboarding@resend.dev>',
      to: [process.env.CONTACT_MAIL_TO || process.env.NETWORK_MAIL_TO || exchangeRecipient],
      reply_to: [value.email],
      subject: mail.subject,
      text: mail.text,
    }),
  })
  if (!res.ok) {
    console.error('contact send failed', res.status, await res.text().catch(() => ''))
    return NextResponse.json({ ok: false, reason: 'send-failed' }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
