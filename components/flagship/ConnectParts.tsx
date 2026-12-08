import Image from 'next/image'
import type { ReactNode } from 'react'
import s from './connect.module.css'

export function ConnectMast({ right }: { right: string }) {
  return (
    <header className={s.mast}>
      <a href="/forge-preview/flagship" className={s.mono} aria-label="Gary L. Mariner II, full site">
        <span>G</span>
        <span>L</span>
        <span>M</span>
      </a>
      <span>{right}</span>
    </header>
  )
}

export function Plate({ priority = false }: { priority?: boolean }) {
  return (
    <div className={s.plateWrap}>
      <figure className={s.plate}>
        <Image
          src="/images/gary-portrait.jpg"
          alt="Gary L. Mariner II"
          width={2048}
          height={3072}
          priority={priority}
          sizes="(min-width: 860px) 36vw, 70vw"
        />
        <span className={s.reg} data-pos="tl" aria-hidden="true" />
        <span className={s.reg} data-pos="tr" aria-hidden="true" />
        <span className={s.reg} data-pos="bl" aria-hidden="true" />
        <span className={s.reg} data-pos="br" aria-hidden="true" />
      </figure>
    </div>
  )
}

type Row = {
  code: string
  name: string
  note?: string
  href: string
  download?: string
  onClick?: () => void
}

export function IndexGroup({ label, rows }: { label: string; rows: Row[] }) {
  return (
    <div className={s.indexGroup}>
      <p className={s.indexLabel}>{label}</p>
      <ul className={s.indexList}>
        {rows.map((row) => {
          const external = row.href.startsWith('http')
          return (
            <li key={row.name}>
              <a
                href={row.href}
                className={s.row}
                onClick={row.onClick}
                {...(row.download ? { download: row.download } : {})}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <span className={s.rowCode} aria-hidden="true">
                  {row.code}
                </span>
                <span>
                  <span className={s.rowName}>{row.name}</span>
                  {row.note ? <span className={s.rowNote}>{row.note}</span> : null}
                </span>
                <span className={s.rowArrow} aria-hidden="true">
                  {row.download ? '↓' : external ? '↗' : '→'}
                </span>
                {external ? <span className={s.srOnly}> (opens in a new tab)</span> : null}
              </a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function ConnectRoot({ children }: { children: ReactNode }) {
  return <div className={s.root}>{children}</div>
}
