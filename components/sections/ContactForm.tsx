'use client'

import { useRef, useState } from 'react'
import { garyContact } from '@/lib/vcard'
import { emptyInquiry, validateInquiry, type Inquiry, type InquiryErrors } from '@/lib/contact-inquiry'
import { trackEvent } from '@/lib/analytics'
import s from '@/components/contact/contact.module.css'

type Status = 'idle' | 'sending' | 'sent' | 'failed'

const labels: Record<keyof Inquiry, string> = {
  name: 'Your name',
  email: 'Email',
  company: 'Company or organization',
  message: 'What are you working on?',
}

// Sends straight to Gary through /api/contact. If that can't go through, the
// visitor gets a prefilled email link to use instead; nothing opens on its own.
export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [form, setForm] = useState<Inquiry>({ ...emptyInquiry })
  const [errors, setErrors] = useState<InquiryErrors>({})
  const started = useRef(Date.now())
  const honeypot = useRef<HTMLInputElement>(null)
  const summary = useRef<HTMLDivElement>(null)

  const change = (key: keyof Inquiry) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const mailtoHref = () => {
    const subject = encodeURIComponent(`Conversation request from ${form.name || 'garymariner.com'}`)
    const body = encodeURIComponent(
      [`Name: ${form.name}`, `Company or organization: ${form.company || 'Not given'}`, '', form.message].join('\n'),
    )
    return `mailto:${garyContact.primaryEmail}?subject=${subject}&body=${body}`
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const { errors: found } = validateInquiry(form)
    const clean = Object.fromEntries(Object.entries(found).filter(([, v]) => v)) as InquiryErrors
    setErrors(clean)
    if (Object.keys(clean).length) {
      requestAnimationFrame(() => summary.current?.focus())
      return
    }
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, website: honeypot.current?.value ?? '', elapsed: Date.now() - started.current }),
      })
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; errors?: InquiryErrors }
      if (res.ok && data.ok) {
        setStatus('sent')
        trackEvent({ event: 'contact_form_sent', label: 'Contact form', href: '/contact' })
        return
      }
      if (res.status === 422 && data.errors) {
        setErrors(data.errors)
        setStatus('idle')
        requestAnimationFrame(() => summary.current?.focus())
        return
      }
      setStatus('failed')
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'sent') {
    return (
      <div className={s.success} role="status">
        <p className={s.label}>Sent</p>
        <h3 className={s.heading}>Thank you, {form.name.split(' ')[0]}.</h3>
        <p className={s.copy}>
          Your note is with Gary. He will reply to {form.email} directly.
        </p>
      </div>
    )
  }

  const errorKeys = (Object.keys(errors) as (keyof Inquiry)[]).filter((k) => errors[k])

  return (
    <form onSubmit={handleSubmit} className={s.form} noValidate>
      {errorKeys.length > 0 && (
        <div ref={summary} tabIndex={-1} role="alert" className={s.errorSummary}>
          <p>Check these and send again:</p>
          <ul>
            {errorKeys.map((k) => (
              <li key={k}>
                <a href={`#contact-${k}`}>{errors[k]}</a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className={s.pair}>
        <Field id="name" label={labels.name} type="text" autoComplete="name" value={form.name} onChange={change('name')} error={errors.name} required />
        <Field id="email" label={labels.email} type="email" autoComplete="email" value={form.email} onChange={change('email')} error={errors.email} required />
      </div>

      <Field id="company" label={labels.company} type="text" autoComplete="organization" value={form.company} onChange={change('company')} error={errors.company} />

      <div className={s.field}>
        <label htmlFor="contact-message">
          {labels.message} <span className={s.hint}>(required)</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          value={form.message}
          onChange={change('message')}
          placeholder="The problem, what you've tried, and what a good outcome looks like."
          required
          rows={5}
          maxLength={4000}
          className={s.input}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
        />
        {errors.message && <p id="contact-message-error" className={s.error}>{errors.message}</p>}
      </div>

      <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
        <label htmlFor="contact-website">Website</label>
        <input ref={honeypot} id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={s.submitRow}>
        <button type="submit" className={s.outline} disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send to Gary'}
        </button>
      </div>

      <p role="status" aria-atomic="true" className={s.copy}>
        {status === 'failed' && (
          <>
            That didn&apos;t go through from here. Your note is still above.{' '}
            <a href={mailtoHref()} className={s.textLink}>Send it from your email app</a> instead, or write to{' '}
            {garyContact.primaryEmail}.
          </>
        )}
      </p>
    </form>
  )
}

interface FieldProps {
  id: keyof Inquiry
  label: string
  type: string
  autoComplete?: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  error?: string
  required?: boolean
}

function Field({ id, label, type, autoComplete, value, onChange, error, required }: FieldProps) {
  const inputId = `contact-${id}`
  return (
    <div className={s.field}>
      <label htmlFor={inputId}>
        {label}
        {required ? <span className={s.hint}>(required)</span> : <span className={s.hint}>(optional)</span>}
      </label>
      <input
        type={type}
        id={inputId}
        name={id}
        autoComplete={autoComplete}
        value={value}
        onChange={onChange}
        required={required}
        className={s.input}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
      />
      {error && <p id={`${inputId}-error`} className={s.error}>{error}</p>}
    </div>
  )
}
