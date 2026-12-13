import Link from 'next/link'
import type { Metadata } from 'next'
import s from '@/components/contact/contact.module.css'

export const metadata: Metadata = {
  title: 'Page not found · Gary L. Mariner II',
  robots: { index: false, follow: false },
}

const routes = [
  { href: '/', label: 'Home', note: 'Start from the beginning.' },
  { href: '/contact', label: 'Begin a conversation', note: 'Tell Gary what you are working on.' },
  { href: '/social', label: 'Links', note: 'Mariner Nexus, the Undugu Foundation and where to follow along.' },
]

export default function NotFound() {
  return (
    <main className={s.page}>
      <div className={`${s.frame} ${s.notFound}`}>
        <p className={s.label}>Sheet not found</p>
        <h1 className={s.title}>This page isn&apos;t in the set.</h1>
        <p className={s.intro}>The link may be old or mistyped. These will get you where you were going.</p>
        <ul className={s.notFoundRoutes}>
          {routes.map((r, i) => (
            <li key={r.href}>
              <Link href={r.href} data-first={i === 0 || undefined}>
                <span>{r.label}</span>
                <small>{r.note}</small>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
