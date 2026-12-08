import s from './finlight.module.css'

// Fins widen toward the right so the light reads as passing behind a wall in perspective.
const finWidths = Array.from({ length: 24 }, (_, i) => Number((1.11 ** i).toFixed(2)))

export function FinLight({ variant = 'scene' }: { variant?: 'scene' | 'portrait' | 'brief' }) {
  return (
    <div aria-hidden="true" className={s.field} data-variant={variant}>
      <div className={s.source}>
        <div className={s.key} />
        <div className={s.fill} />
      </div>
      <div className={s.fins}>
        {finWidths.map((w) => (
          <span key={w} className={s.fin} style={{ flexGrow: w }} />
        ))}
      </div>
      <div className={s.shade} />
      <div className={s.grain} />
    </div>
  )
}
