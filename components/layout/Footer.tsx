import Link from 'next/link'
import { siteContent } from '@/lib/content'
import s from '@/components/contact/contact.module.css'

export function Footer() {
  const { footer } = siteContent
  const external = (href: string) =>
    href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {}

  return (
    <footer className={s.footer}>
      <div className={s.frame}>
        <div className={s.footerTop}>
          <div>
            <p className={s.footerName}>Gary L. Mariner II</p>
            <p className={s.footerMeta}>{footer.tagline}</p>
            <p className={s.footerMeta}>
              {footer.location}&nbsp;&middot;&nbsp;
              <a href={`mailto:${footer.email}`}>{footer.email}</a>
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className={s.footerLinks}>
              {footer.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} {...external(link.href)}>
                    {link.label}
                  </Link>
                </li>
              ))}
              {footer.social.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className={s.footerBase}>
          <p>{footer.legal}</p>
          <a href="https://marinernexus.com" target="_blank" rel="noopener noreferrer">
            Built by Mariner Nexus
          </a>
        </div>
      </div>
    </footer>
  )
}
