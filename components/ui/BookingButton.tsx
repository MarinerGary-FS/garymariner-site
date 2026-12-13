'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/lib/utils'
import { MEETING_TYPES, DEFAULT_CAL_LINK, type MeetingType } from '@/lib/cal-config'
import { trackEvent } from '@/lib/analytics'
import { ensureCal } from '@/lib/cal-embed'
import s from '@/components/contact/contact.module.css'

// Extend window with Cal embed API
declare global {
  interface Window {
    Cal?: (...args: unknown[]) => void
  }
}

interface BookingButtonProps {
  /** primary: the one filled red action in a view. ghost: outlined. text: a plain link. */
  variant?: 'primary' | 'ghost' | 'text'
  /** Kept for older call sites; sizing now comes from DESIGN.md. */
  size?: 'sm' | 'md' | 'lg'
  className?: string
  children: React.ReactNode
  /** Skip qualifier and open this cal link directly */
  calLink?: string
  style?: React.CSSProperties
  onClick?: () => void
  trackingEvent?: string
  trackingLabel?: string
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  )
}

export function BookingButton({
  variant = 'primary',
  className,
  children,
  calLink,
  style,
  onClick,
  trackingEvent,
  trackingLabel,
}: BookingButtonProps) {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<MeetingType | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const panelRef = useRef<HTMLDivElement | null>(null)

  const variants = { primary: s.action, ghost: s.outline, text: s.textLink }
  const classes = cn(variants[variant], className)

  const close = useCallback(() => {
    setOpen(false)
    triggerRef.current?.focus()
  }, [])

  // Lock body scroll while the popup is open, and start loading Cal.com
  useEffect(() => {
    if (!open) return
    ensureCal()
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [open])

  // Move focus into the popup, keep it there, close on Escape
  useEffect(() => {
    if (!open) return
    const panel = panelRef.current
    panel?.querySelector<HTMLElement>('[data-autofocus]')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close()
        return
      }
      if (e.key !== 'Tab' || !panel) return
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]')
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, close])

  const openCal = useCallback((link: string) => {
    ensureCal()
    if (typeof window !== 'undefined' && window.Cal) {
      window.Cal('modal', { calLink: link, config: { theme: 'dark' } })
    } else {
      // Fallback: open in new tab
      window.open(`https://cal.com/${link}`, '_blank', 'noopener,noreferrer')
    }
  }, [])

  const handleClick = () => {
    onClick?.()
    if (trackingEvent) {
      trackEvent({ event: trackingEvent, label: trackingLabel })
    }
    if (calLink) {
      // Direct open — no qualifier needed
      openCal(calLink)
    } else {
      // Show qualifier modal
      setSelected(null)
      setOpen(true)
    }
  }

  const handleContinue = () => {
    const link = selected ? selected.calLink : DEFAULT_CAL_LINK
    setOpen(false)
    // Small delay so modal closes before Cal popup opens
    setTimeout(() => openCal(link), 150)
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={classes}
        style={style}
        onClick={handleClick}
      >
        {children}
        {variant !== 'ghost' && <Arrow />}
      </button>

      {/* Qualifier popup, rendered at the body so no parent can clip or hide it */}
      {open &&
        createPortal(
          <div
            className={s.dialog}
            role="dialog"
            aria-modal="true"
            aria-label="Select a meeting type"
          >
            <div className={s.backdrop} onClick={close} />

            <div ref={panelRef} className={s.panel}>
              <div className={s.panelHead}>
                <div>
                  <p className={s.label}>Controlled invitation</p>
                  <h2>What type of conversation fits best?</h2>
                </div>
                <button type="button" onClick={close} className={s.close} aria-label="Close">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                    <path d="M3 3l10 10M13 3L3 13" />
                  </svg>
                </button>
              </div>

              <ul className={s.options}>
                {MEETING_TYPES.map((type, i) => {
                  const isSelected = selected?.id === type.id
                  return (
                    <li key={type.id}>
                      <button
                        type="button"
                        className={s.option}
                        aria-pressed={isSelected}
                        onClick={() => setSelected(type)}
                        {...(i === 0 ? { 'data-autofocus': true } : {})}
                      >
                        <span className={s.marker} aria-hidden="true" />
                        <span className={s.optionName}>{type.label}</span>
                        <span className={s.optionTime}>{type.duration}</span>
                        <span className={s.optionNote}>{type.description}</span>
                        {isSelected && <span className={s.optionState}>Selected</span>}
                      </button>
                    </li>
                  )
                })}
              </ul>

              <div className={s.panelActions}>
                <button
                  type="button"
                  onClick={handleContinue}
                  disabled={!selected}
                  className={s.action}
                >
                  Continue to Booking
                  <Arrow />
                </button>
                <button type="button" onClick={close} className={s.cancel}>
                  Cancel
                </button>
              </div>

              <p className={s.panelNote}>
                Not sure which to pick? Start with a Strategy Call.
              </p>
            </div>
          </div>,
          document.body
        )}
    </>
  )
}
