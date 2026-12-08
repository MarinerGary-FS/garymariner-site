// Fins widen toward the right so the light reads as passing behind a wall in perspective.
const finWidths = Array.from({ length: 24 }, (_, index) => Number((1.11 ** index).toFixed(2)))

export function FinLightBackground() {
  return (
    <div
      aria-hidden="true"
      className="fin-light pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="fin-light-source absolute inset-0">
        <div className="fin-light-key absolute rounded-full" />
        <div className="fin-light-fill absolute rounded-full" />
      </div>
      <div className="absolute inset-0 flex">
        {finWidths.map((width) => (
          <span key={width} className="fin-light-fin" style={{ flexGrow: width }} />
        ))}
      </div>
      <div className="fin-light-shade absolute inset-0" />
      <div className="fin-light-grain absolute inset-0" />
    </div>
  )
}
