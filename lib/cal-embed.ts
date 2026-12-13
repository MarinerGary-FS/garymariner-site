// Cal.com's embed loader, installed only when someone starts to book, so pages
// without a booking button never fetch the third-party script.
type CalFn = ((...args: unknown[]) => void) & { loaded?: boolean; ns?: Record<string, unknown>; q?: unknown[][] }

export function ensureCal() {
  if (typeof window === 'undefined' || window.Cal) return
  const w = window as unknown as { Cal?: CalFn }
  const src = 'https://app.cal.com/embed/embed.js'
  const cal: CalFn = function (...args: unknown[]) {
    if (!cal.loaded) {
      cal.ns = {}
      cal.q = cal.q || []
      const script = document.createElement('script')
      script.src = src
      script.async = true
      document.head.appendChild(script)
      cal.loaded = true
    }
    ;(cal.q = cal.q || []).push(args)
  }
  w.Cal = cal
  cal('init', { origin: 'https://cal.com' })
}
