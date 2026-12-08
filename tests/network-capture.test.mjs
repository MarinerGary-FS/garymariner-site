import test from 'node:test'
import assert from 'node:assert/strict'
import { captureEmail, visitorVCard } from '../lib/network-capture.ts'

const v = { name: 'Jordan A. Test', email: 'jordan@example.com', phone: '404 555 0100', context: 'Tech Week; coffee, then lunch' }

test('visitor vCard carries name, email, phone and where we met, escaped', () => {
  const card = visitorVCard(v, 'December 8, 2026')
  assert.match(card, /^BEGIN:VCARD\r\nVERSION:3.0\r\n/)
  assert.match(card, /\r\nN:Test;Jordan A\.;;;\r\n/)
  assert.match(card, /\r\nEMAIL;TYPE=INTERNET:jordan@example\.com\r\n/)
  assert.match(card, /\r\nTEL;TYPE=CELL:404 555 0100\r\n/)
  assert.match(card, /NOTE:Met December 8\\, 2026\. Tech Week\\\; coffee\\, then lunch\./)
})

test('email omits phone line from the card when not given and names the visitor in the subject', () => {
  const mail = captureEmail({ ...v, phone: '' }, 'December 8, 2026')
  assert.equal(mail.subject, 'New contact: Jordan A. Test (Tech Week; coffee, then lunch)')
  assert.doesNotMatch(mail.vcard, /TEL/)
  assert.match(mail.text, /Phone: not given/)
})
