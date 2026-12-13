'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { sheets, type SheetId } from '@/lib/flagship-content'
import s from './flagship.module.css'

// The drawing-set title block doubles as the site's navigation: it names the
// sheet the visitor is on and opens the sheet index.
export function TitleBlock({ active }: { active: SheetId }) {
  const [open, setOpen] = useState(false)
  const [tucked, setTucked] = useState(false)
  const listId = useId()
  const rootRef = useRef<HTMLDivElement | null>(null)
  const current = sheets.find((sheet) => sheet.id === active) ?? sheets[0]
  const index = sheets.indexOf(current)

  // On phones the block sits over the reading column, so it tucks away while
  // the visitor scrolls down and returns as soon as they scroll up or stop near the end.
  useEffect(() => {
    let last = window.scrollY
    let raf = 0
    const check = () => {
      raf = 0
      const y = window.scrollY
      const atEnd = y + window.innerHeight >= document.documentElement.scrollHeight - 40
      if (Math.abs(y - last) < 6) return
      setTucked(y > last && y > 120 && !atEnd)
      last = y
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  return (
    <div
      ref={rootRef}
      className={s.titleBlock}
      data-open={open ? '' : undefined}
      data-tucked={tucked && !open ? '' : undefined}
    >
      <nav id={listId} aria-label="Sheets" className={s.sheetIndex} hidden={!open}>
        <ol>
          {sheets.map((sheet) => (
            <li key={sheet.id}>
              <a
                href={`#${sheet.id}`}
                aria-current={sheet.id === active ? 'location' : undefined}
                onClick={() => setOpen(false)}
              >
                <span>{sheet.code}</span>
                {sheet.name}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <button
        type="button"
        className={s.titleButton}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={s.tbName}>Gary L. Mariner II</span>
        <span className={s.tbSheet}>
          <span className={s.tbCode}>{current.code}</span>
          <span className={s.tbSheetName}>{current.name}</span>
        </span>
        <span className={s.tbTicks} aria-hidden="true">
          {sheets.map((sheet, i) => (
            <span key={sheet.id} data-on={i <= index ? '' : undefined} />
          ))}
        </span>
        <span className="sr-only">{open ? 'Close sheet index' : 'Open sheet index'}</span>
      </button>
    </div>
  )
}
