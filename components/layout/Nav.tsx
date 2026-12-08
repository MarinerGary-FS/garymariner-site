'use client'

import { useState, useEffect, useId, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BookingButton } from '@/components/ui/BookingButton'
import { siteContent } from '@/lib/content'
import s from '@/components/contact/contact.module.css'

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  )
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuId = useId()
  const toggleRef = useRef<HTMLButtonElement | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const pathname = usePathname()
  const { nav } = siteContent

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the mobile menu is open; Escape closes it
  useEffect(() => {
    if (!menuOpen) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
        return
      }
      // Keep Tab inside the open menu: after its last item, return to the toggle
      if (e.key === 'Tab' && !e.shiftKey) {
        const items = menuRef.current?.querySelectorAll<HTMLElement>('a[href], button')
        const last = items?.[items.length - 1]
        if (last && document.activeElement === last) {
          e.preventDefault()
          toggleRef.current?.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const external = (href: string) =>
    href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {}

  return (
    <>
      <header className={s.chrome} data-scrolled={scrolled || menuOpen}>
        <div className={`${s.frame} ${s.bar}`}>
          <Link href="/" className={s.mark} aria-label="Gary L. Mariner II — Home">
            Gary L. Mariner II
          </Link>

          <nav className={s.links} aria-label="Primary">
            {nav.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                {...external(link.href)}
                aria-current={pathname === link.href ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <BookingButton
            variant="text"
            className={s.navBooking}
            trackingEvent="booking_cta_click"
            trackingLabel={nav.cta.label}
          >
            {nav.cta.label}
          </BookingButton>

          <button
            ref={toggleRef}
            type="button"
            className={s.toggle}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls={menuId}
          >
            <span aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div ref={menuRef} id={menuId} className={s.menu} data-open={menuOpen}>
        <ul>
          {nav.links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                {...external(link.href)}
                onClick={() => setMenuOpen(false)}
                aria-current={pathname === link.href ? 'page' : undefined}
              >
                {link.label}
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
        <BookingButton
          variant="text"
          className={s.menuBooking}
          onClick={() => setMenuOpen(false)}
          trackingEvent="booking_cta_click"
          trackingLabel={nav.cta.label}
        >
          {nav.cta.label}
        </BookingButton>
      </div>
    </>
  )
}
