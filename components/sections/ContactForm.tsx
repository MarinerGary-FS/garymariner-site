'use client'

import { useState } from 'react'
import { garyContact } from '@/lib/vcard'
import s from '@/components/contact/contact.module.css'

type Status = 'idle' | 'submitting' | 'success' | 'error'

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')

    const subject = encodeURIComponent(`Alignment inquiry from ${form.name}`)
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        `Company / Organization: ${form.company || 'Not provided'}`,
        '',
        form.message,
      ].join('\n')
    )

    window.location.href = `mailto:${garyContact.primaryEmail}?subject=${subject}&body=${body}`
    setStatus('success')
    setForm({ name: '', email: '', company: '', message: '' })
  }

  if (status === 'success') {
    return (
      <div className={s.success} role="status">
        <p className={s.label}>Message prepared</p>
        <h3 className={s.heading}>Your message is ready.</h3>
        <p className={s.copy}>
          Your email client should open with the context filled in. If it does not, email
          {` ${garyContact.primaryEmail} `}directly.
        </p>
        <a
          href="https://cal.com/garymariner"
          target="_blank"
          rel="noopener noreferrer"
          className={s.outline}
        >
          Begin a conversation
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={s.form}>
      <div className={s.pair}>
        <Field
          label="Full Name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <Field
          label="Email Address"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={form.email}
          onChange={handleChange}
          required
        />
      </div>

      <Field
        label="Company / Organization"
        name="company"
        type="text"
        autoComplete="organization"
        placeholder="Optional"
        value={form.company}
        onChange={handleChange}
      />

      <div className={s.field}>
        <label htmlFor="message">
          Message <span className={s.hint}>(required)</span>
        </label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Describe the system, workflow, or execution gap you are trying to solve."
          required
          rows={5}
          className={s.input}
        />
      </div>

      <div className={s.submitRow}>
        <button
          type="submit"
          className={s.outline}
          disabled={status === 'submitting'}
          aria-disabled={status === 'submitting'}
        >
          {status === 'submitting' ? 'Preparing...' : 'Explore alignment'}
        </button>

        {status === 'error' && (
          <p className={s.error}>Something went wrong. Please try again or email directly.</p>
        )}
      </div>
    </form>
  )
}

interface FieldProps {
  label: string
  name: string
  type: string
  autoComplete?: string
  placeholder?: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  required?: boolean
}

function Field({ label, name, type, autoComplete, placeholder, value, onChange, required }: FieldProps) {
  return (
    <div className={s.field}>
      <label htmlFor={name}>
        {label}
        {required && <span className={s.hint}>(required)</span>}
      </label>
      <input
        type={type}
        id={name}
        name={name}
        autoComplete={autoComplete}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={s.input}
      />
    </div>
  )
}
