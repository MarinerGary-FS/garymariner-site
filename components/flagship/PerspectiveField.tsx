'use client'

import { useEffect, useRef } from 'react'

type Props = {
  /** 0..1 progress through the arrival sheet; moves the viewpoint forward. */
  progressRef: React.MutableRefObject<number>
}

// A one-point perspective drawing: a floor plane receding to a horizon,
// with a colonnade of fins on each side and a slow band of light moving
// between them. Vision sits at the vanishing point; execution is the floor
// under the visitor's feet.
export function PerspectiveField({ progressRef }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let dpr = 1
    let raf = 0
    let visible = true
    const start = performance.now()
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
    }

    const ease = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3)

    const draw = (now: number) => {
      const t = (now - start) / 1000
      const build = reduce ? 1 : ease(t / 2.6)
      const p = progressRef.current
      pointer.x += (pointer.tx - pointer.x) * 0.05
      pointer.y += (pointer.ty - pointer.y) * 0.05

      const mobile = w < 760
      const cx = w * (mobile ? 0.5 : 0.64) + pointer.x * w * 0.03
      const cy = h * (mobile ? 0.36 : 0.42) + pointer.y * h * 0.02
      const f = Math.max(w, h) * (mobile ? 0.62 : 0.55)
      const camZ = p * 5.5 + (reduce ? 0 : t * 0.04)

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)

      const project = (X: number, Y: number, Z: number) => {
        const z = Z - camZ
        return { x: cx + (f * X) / z, y: cy + (f * Y) / z, z }
      }
      const fog = (z: number) => Math.max(0, Math.min(1, 1.25 - z / 16))
      const floorY = 1.5
      const ceilY = -2.6
      const near = 0.35

      // Horizon
      const hz = build * w
      ctx.strokeStyle = 'rgba(235,242,255,0.6)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(cx - hz, cy)
      ctx.lineTo(cx + hz, cy)
      ctx.stroke()

      // Floor: lines receding to the vanishing point
      const zEdge = (f * floorY) / Math.max(1, h - cy)
      for (let X = -14; X <= 14; X += 1.4) {
        const a = project(X, floorY, camZ + Math.max(near, zEdge))
        const x2 = a.x + (cx - a.x) * build
        const y2 = a.y + (cy - a.y) * build
        const g = ctx.createLinearGradient(a.x, a.y, cx, cy)
        g.addColorStop(0, 'rgba(235,242,255,0.34)')
        g.addColorStop(0.7, 'rgba(235,242,255,0.1)')
        g.addColorStop(1, 'rgba(235,242,255,0)')
        ctx.strokeStyle = g
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(x2, y2)
        ctx.stroke()
      }

      // Floor: cross lines that advance as the visitor moves forward
      const step = 1.6
      const first = Math.floor(camZ / step) * step
      for (let Z = first + step; Z < first + 28; Z += step) {
        const l = project(-14, floorY, Z)
        const r = project(14, floorY, Z)
        if (l.z < near) continue
        const a = fog(l.z) * 0.3 * build
        if (a <= 0.005) continue
        ctx.strokeStyle = `rgba(235,242,255,${a})`
        ctx.beginPath()
        ctx.moveTo(l.x, l.y)
        ctx.lineTo(r.x, r.y)
        ctx.stroke()
      }

      // Colonnade of fins, with a band of light travelling between them
      const lightZ = camZ + 3 + ((reduce ? 4 : t * 0.9) % 16)
      const finStep = 2.2
      const finFirst = Math.floor(camZ / finStep) * finStep
      const sides = mobile ? [-3.4, 3.4] : [-4.2, 3.2]
      for (const side of sides) {
        const depth = side < 0 ? -0.45 : 0.45
        for (let Z = finFirst + finStep; Z < finFirst + 30; Z += finStep) {
          if (Z - camZ < near + 0.2) continue
          const visibleBuild = build * 30 - (Z - camZ)
          if (visibleBuild < 0) continue
          const a1 = project(side, floorY, Z)
          const a2 = project(side, ceilY, Z)
          const b1 = project(side + depth, floorY, Z)
          const b2 = project(side + depth, ceilY, Z)
          const d = fog(a1.z)
          const light = Math.exp(-Math.pow((Z - lightZ) / 1.6, 2))
          // shadow cast across the floor, away from the light at the centre
          const s1 = project(side + depth, floorY, Z)
          const s2 = project(side + depth * 3.2, floorY, Z + 1.1)
          const s3 = project(side + depth * 2.2, floorY, Z + 1.1)
          ctx.fillStyle = `rgba(3,10,32,${0.32 * d * build})`
          ctx.beginPath()
          ctx.moveTo(a1.x, a1.y)
          ctx.lineTo(s1.x, s1.y)
          ctx.lineTo(s2.x, s2.y)
          ctx.lineTo(s3.x, s3.y)
          ctx.closePath()
          ctx.fill()
          // the fin itself: a dark solid face, lit red as the light passes
          ctx.fillStyle = `rgba(8,22,56,${0.72 * d})`
          ctx.beginPath()
          ctx.moveTo(a1.x, a1.y)
          ctx.lineTo(a2.x, a2.y)
          ctx.lineTo(b2.x, b2.y)
          ctx.lineTo(b1.x, b1.y)
          ctx.closePath()
          ctx.fill()
          if (light > 0.04) {
            ctx.fillStyle = `rgba(226,40,36,${light * 0.85 * d})`
            ctx.fill()
          }
          ctx.strokeStyle = `rgba(235,242,255,${(0.32 + light * 0.5) * d})`
          ctx.beginPath()
          ctx.moveTo(a1.x, a1.y)
          ctx.lineTo(a2.x, a2.y)
          ctx.stroke()
        }
      }

      // Vanishing point: the mark of vision
      const vpA = Math.max(0, build - 0.55) / 0.45
      ctx.strokeStyle = `rgba(239,59,51,${0.9 * vpA * (1 - p)})`
      ctx.beginPath()
      ctx.moveTo(cx - 9, cy)
      ctx.lineTo(cx + 9, cy)
      ctx.moveTo(cx, cy - 9)
      ctx.lineTo(cx, cy + 9)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(cx, cy, 4, 0, Math.PI * 2)
      ctx.stroke()
      ctx.fillStyle = `rgba(235,242,255,${0.62 * vpA * (1 - p)})`
      ctx.font = '500 10px "IBM Plex Sans", system-ui, sans-serif'
      ctx.textBaseline = 'bottom'
      ctx.fillText('V I S I O N', cx + 12, cy - 8)

      if (visible && !reduce) raf = requestAnimationFrame(draw)
    }

    const onMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2
    }
    const onScrollStatic = () => {
      if (reduce) requestAnimationFrame(draw)
    }

    resize()
    const ro = new ResizeObserver(() => {
      resize()
      if (reduce) requestAnimationFrame(draw)
    })
    ro.observe(canvas)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !reduce) {
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(draw)
      }
    })
    io.observe(canvas)
    if (!reduce) window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScrollStatic, { passive: true })
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScrollStatic)
    }
  }, [progressRef])

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
}
