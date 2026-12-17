import { useEffect, useId, useRef, type RefObject } from 'react'
import { clamp, prefersReducedMotion } from '../../lib/motion'

/**
 * Poignée vers la jonction : le tracé est redessiné à chaque image par l'animation
 * de la section (`k` = 0 : ligne droite, `k` = 1 : ligne en queue de bulle).
 */
export interface JunctionHandle {
  /** Forme de la ligne, de 0 (droite) à 1 (queue de bulle). */
  k: number
  /** Redessine le tracé et les dégradés selon `k` et la largeur courante. */
  draw: () => void
  /** Les six arrêts du dégradé lumineux (trait `.g`). */
  glowStops: SVGStopElement[]
  /** Le trait lumineux. */
  glow: SVGPathElement
  /** Largeur courante de la jonction. */
  width: () => number
}

const LINE_COLORS = [
  'var(--color-neutral-91)',
  'var(--color-neutral-91)',
  'var(--color-brand)',
  'var(--color-brand)',
  'var(--color-neutral-91)',
  'var(--color-neutral-91)',
]
const GLOW_OPACITIES = [0, 1, 0, 0, 1, 0]

interface JunctionProps {
  handle: RefObject<JunctionHandle | null>
}

/** Ligne qui sépare deux sections : elle prend la queue d'une bulle de message. */
export function Junction({ handle }: JunctionProps) {
  const box = useRef<HTMLDivElement>(null)
  const line = useRef<SVGPathElement>(null)
  const glow = useRef<SVGPathElement>(null)
  const uid = useId().replace(/:/g, '')
  const lineGradient = `la${uid}`
  const glowGradient = `lb${uid}`

  useEffect(() => {
    const el = box.current
    const a = line.current
    const b = glow.current
    if (!el || !a || !b) return
    const svg = a.ownerSVGElement!
    const gradA = svg.querySelector(`#${lineGradient}`)!
    const gradB = svg.querySelector(`#${glowGradient}`)!
    const lineStops = [...gradA.querySelectorAll('stop')]
    const glowStops = [...gradB.querySelectorAll('stop')]

    const self: JunctionHandle = {
      k: prefersReducedMotion() ? 1 : 0,
      glowStops,
      glow: b,
      width: () => el.offsetWidth,
      draw: () => {
        const W = el.offsetWidth
        // Ligne masquée (largeur nulle) : rien à tracer, les dégradés n'ont pas d'étendue.
        if (!W) return
        const c = W / 2 - 14
        const k = self.k
        const y = (v: number) => (0.5 + v * k).toFixed(2)
        const X = (v: number) => (c + v).toFixed(1)
        const d = `M0 .5H${X(0)}C${X(3)} .5 ${X(5)} ${y(1.4)} ${X(5)} ${y(4)}V${y(19)}C${X(5)} ${y(23)} ${X(8.6)} ${y(24)} ${X(11.4)} ${y(21.2)}L${X(29)} ${y(4)}C${X(32)} ${y(1.2)} ${X(35)} .5 ${X(40)} .5H${W}`
        a.setAttribute('d', d)
        b.setAttribute('d', d)
        gradA.setAttribute('x2', String(W))
        gradB.setAttribute('x2', String(W))
        const m = k > 0 ? 1 : 0
        ;[0, (c - 90 * m) / W, (c + 4) / W, (c + 34) / W, (c + 130 * m) / W, 1].forEach((offset, i) =>
          lineStops[i].setAttribute('offset', String(offset)),
        )
        // La ligne se teinte de vert à mesure qu'elle prend la forme de la queue.
        const t = clamp(self.k)
        ;[2, 3].forEach((i) => {
          lineStops[i].setAttribute('stop-opacity', '1')
          lineStops[i].setAttribute(
            'stop-color',
            `color-mix(in srgb,var(--color-brand) ${Math.round(t * 70)}%,var(--color-neutral-91))`,
          )
        })
      },
    }

    handle.current = self
    const observer = new ResizeObserver(self.draw)
    observer.observe(el)
    self.draw()
    return () => {
      observer.disconnect()
      handle.current = null
    }
  }, [handle, lineGradient, glowGradient])

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[-1px] z-2 h-[30px]"
      aria-hidden="true"
      ref={box}
    >
      <svg className="block overflow-visible" width="100%" height="30">
        <path
          className="fill-none [stroke-linecap:round] [stroke-linejoin:round]"
          ref={line}
          stroke={`url(#${lineGradient})`}
        />
        <path
          className="fill-none stroke-[1.6] opacity-0 [stroke-linecap:round] [stroke-linejoin:round]"
          ref={glow}
          stroke={`url(#${glowGradient})`}
        />
        <defs>
          <linearGradient id={lineGradient} gradientUnits="userSpaceOnUse" x1={0} x2={1}>
            {LINE_COLORS.map((color, i) => (
              <stop key={i} offset={0} stopColor={color} />
            ))}
          </linearGradient>
          <linearGradient id={glowGradient} gradientUnits="userSpaceOnUse" x1={0} x2={1}>
            {GLOW_OPACITIES.map((opacity, i) => (
              <stop key={i} offset={0} stopColor="var(--color-mint)" stopOpacity={opacity} />
            ))}
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}
