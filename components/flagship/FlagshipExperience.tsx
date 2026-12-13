'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { FinLight } from './FinLight'
import { TitleBlock } from './TitleBlock'
import { EvidenceSystem } from './EvidenceSystem'
import {
  architect,
  arrival,
  entry,
  floors,
  foundation,
  sheets,
  translation,
  type SheetId,
} from '@/lib/flagship-content'
import s from './flagship.module.css'

const clamp = (v: number) => Math.min(1, Math.max(0, v))

export function FlagshipExperience() {
  const arrivalRef = useRef<HTMLElement | null>(null)
  const translationRef = useRef<HTMLElement | null>(null)
  const [active, setActive] = useState<SheetId>('arrival')

  // Scroll progress for the pinned sheets, written to CSS custom properties so
  // the browser does the work without React re-rendering on every frame.
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const vh = window.innerHeight
      for (const el of [
        arrivalRef.current,
        translationRef.current,
      ]) {
        if (!el) continue
        const r = el.getBoundingClientRect()
        const p = clamp(-r.top / Math.max(1, r.height - vh))
        el.style.setProperty('--p', p.toFixed(4))
      }
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  // Which sheet the visitor is on, for the title block.
  useEffect(() => {
    const els = sheets
      .map((sheet) => document.getElementById(sheet.id))
      .filter((el): el is HTMLElement => Boolean(el))
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id as SheetId)
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // Reveal-on-entry for elements marked data-draw.
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-draw]'))
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute('data-drawn', '')
            io.unobserve(e.target)
          }
        }
      },
      { threshold: 0.25 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div className={s.root}>
      <a href="#translation" className={s.skip}>
        Skip the opening
      </a>

      <Link href="/" className={s.mark} aria-label="Gary L. Mariner II, home">
        <span>G</span>
        <span>L</span>
        <span>M</span>
      </Link>

      <TitleBlock active={active} />

      {/* A-01 Arrival */}
      <section id="arrival" ref={arrivalRef} className={s.arrival} aria-labelledby="arrival-title">
        <div className={s.arrivalStage}>
          <div className={s.arrivalLight}>
            <FinLight />
          </div>
          <figure className={s.arrivalPortrait} aria-hidden="true">
            <Image
              src="/images/gary-studio-97.jpg"
              alt=""
              width={1214}
              height={1618}
              priority
              sizes="(min-width: 900px) 48vw, 100vw"
              className={s.arrivalPortraitImg}
            />
          </figure>
          <div className={s.arrivalCopy}>
            <h1 id="arrival-title" className={s.arrivalName}>
              {arrival.name}
            </h1>
            <p className={s.arrivalRole}>{arrival.role}</p>
            <p className={s.arrivalTitle}>
              <span className={s.arrivalLead}>{arrival.lead}</span>{' '}
              <span className={s.arrivalRest}>{arrival.rest}</span>
            </p>
          </div>
          <div className={s.executionMark} aria-hidden="true">
            <span className={s.dimLine} />
            <span className={s.dimLabel}>Execution</span>
            <span className={s.dimLine} />
          </div>
          <p className={s.scrollCue} aria-hidden="true">
            Enter
          </p>
        </div>
      </section>

      {/* A-02 Translation */}
      <section
        id="translation"
        ref={translationRef}
        className={s.translation}
        aria-labelledby="translation-title"
      >
        <div className={s.translationStage}>
          <p className={s.translationTitle}>{translation.kicker}</p>
          <h2 id="translation-title" className={s.translationHeadline}>
            {translation.title}
          </h2>
          <ol className={s.pairs}>
            {translation.pairs.map((pair, i) => (
              <li
                key={pair.from}
                className={s.pair}
                style={{ '--i': i } as React.CSSProperties}
              >
                <span className={s.pairFrom}>{pair.from}</span>
                <span className={s.pairLine} aria-hidden="true">
                  <span />
                </span>
                <span className={s.pairTo}>
                  <span className="sr-only">becomes </span>
                  {pair.to}
                </span>
              </li>
            ))}
          </ol>
          <p className={s.translationBody}>{translation.body}</p>
        </div>
      </section>

      {/* A-03 Evidence */}
      <EvidenceSystem />

      {/* A-04 Section */}
      <section id="section" className={s.section} aria-labelledby="section-title">
        <header className={s.sectionHead}>
          <h2 id="section-title" className={s.h2}>
            The organizations I build and serve.
          </h2>
          <p className={s.lede}>
            Each keeps its own name, people and purpose. Read across them and the same
            idea carries every floor.
          </p>
        </header>

        <div className={s.building} data-draw>
          <div className={s.columns} aria-hidden="true">
            {Array.from({ length: 2 }).map((_, i) => (
              <span key={i} />
            ))}
          </div>
          <ul className={s.floors}>
            {floors.map((floor) => (
              <li key={floor.id} className={s.floor} tabIndex={0}>
                <span className={s.level} aria-hidden="true">
                  L{floor.level}
                </span>
                <div className={s.floorMain}>
                  <h3 className={s.floorName}>{floor.name}</h3>
                  <p className={s.floorRole}>{floor.role}</p>
                </div>
                <p className={s.floorBody}>{floor.body}</p>
                <div className={s.floorSide}>
                  <span className={s.relation}>{floor.relation}</span>
                  {floor.href ? (
                    <a
                      href={floor.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={s.floorLink}
                    >
                      {floor.linkName === floor.name ? 'Visit' : `Visit ${floor.linkName}`}
                      <span className="sr-only">
                        {floor.linkName === floor.name ? ` ${floor.linkName}` : ''} (opens in a new tab)
                      </span>
                      <span aria-hidden="true"> ↗</span>
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
          <div className={s.slab}>
            <span className={s.slabHatch} aria-hidden="true" />
            <p className={s.slabText}>{foundation}</p>
          </div>
        </div>
      </section>

      {/* A-05 The architect */}
      <section id="architect" className={s.architect} aria-labelledby="architect-title">
        <figure className={s.plate} data-draw>
          <Image
            src="/images/glm-business.jpg"
            alt="Gary L. Mariner II in a grey suit and blue tie, seated in a leather chair."
            width={1800}
            height={1800}
            sizes="(min-width: 900px) 40vw, 86vw"
            className={s.plateImg}
          />
          <span className={s.reg} data-pos="tl" aria-hidden="true" />
          <span className={s.reg} data-pos="tr" aria-hidden="true" />
          <span className={s.reg} data-pos="bl" aria-hidden="true" />
          <span className={s.reg} data-pos="br" aria-hidden="true" />
        </figure>
        <div className={s.architectCopy}>
          <p className={s.kicker}>Architect &amp; builder</p>
          <h2 id="architect-title" className={s.h2}>
            {architect.title}
          </h2>
          <p className={s.lede}>{architect.body}</p>
        </div>
      </section>

      {/* A-06 Entry */}
      <section id="entry" className={s.entry} aria-labelledby="entry-title">
        <h2 id="entry-title" className={s.entryTitle}>
          {entry.title}
        </h2>
        <p className={s.entryBody}>{entry.body}</p>
        <ul className={s.routes}>
          {entry.routes.map((route, i) => {
            const external = route.href.startsWith('http')
            return (
              <li key={route.label}>
                <a
                  href={route.href}
                  className={s.route}
                  data-primary={i === 0 ? '' : undefined}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className={s.routeLabel}>{route.label}</span>
                  <span className={s.routeNote}>{route.note}</span>
                  <span className={s.routeArrow} aria-hidden="true">
                    {external ? '↗' : '→'}
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
        <footer className={s.colophon}>
          <span>Gary L. Mariner II</span>
          <span>Atlanta</span>
          <span>Drawing set A-01 to A-06</span>
        </footer>
      </section>
    </div>
  )
}
