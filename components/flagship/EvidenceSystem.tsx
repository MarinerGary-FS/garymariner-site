'use client'

import { useState } from 'react'
import { evidence } from '@/lib/flagship-content'
import s from './flagship.module.css'

// The Digital Harmony operating layer, drawn as the system it was: channels in,
// self-service, routing, people, measurement. Each component is selectable so
// the visitor can read what it does; outcomes hang off the drawing as
// dimensions rather than as marketing tiles.
export function EvidenceSystem() {
  const [selected, setSelected] = useState<string>(evidence.nodes[1].id)
  const node = evidence.nodes.find((n) => n.id === selected) ?? evidence.nodes[0]
  const { secondary } = evidence

  return (
    <section id="evidence" className={s.evidence} aria-labelledby="evidence-title">
      <header className={s.evidenceHead}>
        <p className={s.kicker}>{evidence.case}</p>
        <h2 id="evidence-title" className={s.h2}>
          {evidence.hook}
        </h2>
        <p className={s.lede}>{evidence.problem}</p>
        <p className={s.evidenceRole}>{evidence.role}</p>
      </header>

      <div className={s.system} data-draw>
        <div className={s.flow} role="group" aria-label="The operating layer">
          {evidence.nodes.map((n, i) => (
            <button
              key={n.id}
              type="button"
              className={s.node}
              aria-pressed={n.id === selected}
              onClick={() => setSelected(n.id)}
              style={{ '--i': i } as React.CSSProperties}
            >
              <span className={s.nodeIndex} aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className={s.nodeName}>{n.name}</span>
            </button>
          ))}
          <span className={s.loop} aria-hidden="true" />
        </div>
        <p className={s.nodeDetail} aria-live="polite">
          {node.detail}
        </p>
      </div>

      <dl className={s.outcomes} data-draw>
        {evidence.outcomes.map((o, i) => (
          <div key={o.note} className={s.outcome} style={{ '--i': i } as React.CSSProperties}>
            <dt className={s.outcomeNote}>{o.note}</dt>
            <dd className={s.outcomeValue}>
              {o.from ? (
                <>
                  <span className={s.outcomeFrom}>{o.from}</span>
                  <span className={s.outcomeArrow} aria-hidden="true" />
                  <span className="sr-only"> to </span>
                </>
              ) : null}
              <span className={s.outcomeTo}>{o.to}</span>
              <span className={s.outcomeUnit}> {o.unit}</span>
            </dd>
          </div>
        ))}
      </dl>
      <p className={s.evidenceClosing}>{evidence.closing}</p>

      <div className={s.secondary} data-draw>
        <div className={s.secondaryHead}>
          <p className={s.kicker}>{secondary.case}</p>
          <h3 className={s.h3}>{secondary.label}</h3>
        </div>
        <figure className={s.scale}>
          <figcaption className={s.scaleCaption}>
            Portfolio occupancy, from about {secondary.occupancy.from}% to{' '}
            {secondary.occupancy.to}%
          </figcaption>
          <div
            className={s.scaleBar}
            style={
              {
                '--from': secondary.occupancy.from / 100,
                '--to': secondary.occupancy.to / 100,
              } as React.CSSProperties
            }
            aria-hidden="true"
          >
            <span className={s.scaleFrom} />
            <span className={s.scaleTo} />
            <span className={s.scaleTag} data-at="from">
              ~{secondary.occupancy.from}%
            </span>
            <span className={s.scaleTag} data-at="to">
              {secondary.occupancy.to}%
            </span>
          </div>
        </figure>
        <figure className={s.scale}>
          <figcaption className={s.scaleCaption}>
            Maintenance backlog, reduced by {secondary.backlog}%
          </figcaption>
          <div
            className={s.scaleBar}
            style={{ '--from': 1, '--to': (100 - secondary.backlog) / 100 } as React.CSSProperties}
            data-shrink=""
            aria-hidden="true"
          >
            <span className={s.scaleFrom} />
            <span className={s.scaleTo} />
            <span className={s.scaleTag} data-at="to">
              −{secondary.backlog}%
            </span>
          </div>
        </figure>
      </div>
    </section>
  )
}
