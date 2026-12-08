import type { ExchangeDraft } from './network-exchange-handoff'

// Server-side capture for /network: the visitor's details go straight to Gary
// as an email with a ready-to-import vCard, so he can add them later.

const esc = (v: string) => v.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1')

export function visitorVCard(v: ExchangeDraft, metOn: string): string {
  const parts = v.name.split(/\s+/)
  const last = parts.length > 1 ? parts.pop()! : ''
  const first = parts.join(' ')
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${esc(last)};${esc(first)};;;`,
    `FN:${esc(v.name)}`,
    `EMAIL;TYPE=INTERNET:${esc(v.email)}`,
    ...(v.phone ? [`TEL;TYPE=CELL:${esc(v.phone)}`] : []),
    `NOTE:${esc(`Met ${metOn}${v.context ? `. ${v.context}` : ''}. Via GaryMariner.com/network.`)}`,
    'END:VCARD',
    '',
  ].join('\r\n')
}

export function captureEmail(v: ExchangeDraft, metOn: string) {
  const text = [
    `${v.name} shared their details on your business card page.`,
    '',
    `Name: ${v.name}`,
    `Email: ${v.email}`,
    `Phone: ${v.phone || 'not given'}`,
    `Where you met: ${v.context || 'not given'}`,
    `Date: ${metOn}`,
    '',
    'The attached contact card adds them to your phone. Reply to this email to write back to them directly.',
  ].join('\n')
  return {
    subject: `New contact: ${v.name}${v.context ? ` (${v.context.slice(0, 60)})` : ''}`,
    text,
    vcard: visitorVCard(v, metOn),
  }
}
