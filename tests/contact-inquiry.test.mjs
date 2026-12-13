import test from 'node:test'
import assert from 'node:assert/strict'
import { validateInquiry, inquiryEmail } from '../lib/contact-inquiry.ts'

const ok = { name: ' Jordan Test ', email: 'jordan@example.com', company: '', message: 'We need one intake process.' }

test('a complete inquiry passes and is trimmed', () => {
  const { value, errors } = validateInquiry(ok)
  assert.deepEqual(errors, {})
  assert.equal(value.name, 'Jordan Test')
})

test('missing fields say what to fix', () => {
  const { errors } = validateInquiry({ name: '', email: 'nope', company: '', message: '' })
  assert.equal(errors.name, 'Enter your name.')
  assert.match(errors.email, /valid email/)
  assert.match(errors.message, /what you are working on/)
})

test('single-line fields reject line breaks', () => {
  assert.equal(validateInquiry({ ...ok, name: 'A\nB' }).errors.name, 'Use a single line.')
})

test('the email names the sender and company', () => {
  const mail = inquiryEmail({ ...validateInquiry({ ...ok, company: 'Acme' }).value })
  assert.equal(mail.subject, 'Conversation request from Jordan Test, Acme')
  assert.match(mail.text, /Email: jordan@example\.com/)
})
