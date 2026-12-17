import { useEffect, type RefObject } from 'react'
import { tokenRgb } from '../lib/colors'
import { clamp, prefersReducedMotion, wait } from '../lib/motion'

interface HeroRefs {
  hero: RefObject<HTMLElement | null>
  hand: RefObject<HTMLImageElement | null>
  headline: RefObject<HTMLDivElement | null>
  canvas: RefObject<HTMLCanvasElement | null>
}

/** Un point de la grille : x, y, distance à l'émetteur, visibilité (0 près du texte). */
type Dot = [number, number, number, number]
/** Une onde : instant de départ, vitesse en px/s. */
type Wave = [number, number]

const GRID = 18
const WAVE_LIFE = 4200

/**
 * Fond et entrée du héros : la main arrive, le téléphone envoie son signal,
 * les points s'allument autour de lui et la bulle s'ouvre quand l'onde l'atteint.
 */
export function useHeroSignal({ hero, hand, headline, canvas }: HeroRefs): void {
  useEffect(() => {
    const heroEl = hero.current
    const hnd = hand.current
    const big = headline.current
    const surface = canvas.current
    const ctx = surface?.getContext('2d')
    if (!heroEl || !hnd || !big || !surface || !ctx) return

    const calm = prefersReducedMotion()
    const base = document.createElement('canvas')
    const baseCtx = base.getContext('2d')!

    let width = 0
    let height = 0
    let ratio = 1
    let dots: Dot[] = []
    let origin: [number, number] = [0, 0]
    let waves: Wave[] = []
    let frame = 0
    let visible = false
    let alive = true

    const litColor = tokenRgb('signal-lit').join(',')
    const dimColor = tokenRgb('signal-dim').join(',')
    const dot = (g: CanvasRenderingContext2D, q: Dot, lit: number) => {
      g.fillStyle = lit ? `rgba(${litColor},${(0.2 + lit * 0.7) * q[3]})` : `rgba(${dimColor},${0.16 * q[3]})`
      g.beginPath()
      g.arc(q[0], q[1], 1.8 + lit * 2.4, 0, 7)
      g.fill()
    }

    const paint = (now: number) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, surface.width, surface.height)
      ctx.drawImage(base, 0, 0)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      waves = waves.filter((w) => now - w[0] < WAVE_LIFE)
      if (!waves.length) return
      for (const q of dots) {
        let lit = 0
        for (const w of waves) {
          const age = (now - w[0]) / 1000
          lit = Math.max(
            lit,
            clamp(1 - Math.abs(q[2] - age * w[1]) / (w[1] > 400 ? 95 : 60)) * clamp(1 - age / 4.2),
          )
        }
        if (lit > 0.04) dot(ctx, q, lit)
      }
    }

    const measure = () => {
      const box = heroEl.getBoundingClientRect()
      if (!box.width || (box.width === width && box.height === height)) return
      width = box.width
      height = box.height
      ratio = Math.min(2, devicePixelRatio || 1)
      for (const k of [surface, base]) {
        k.width = width * ratio
        k.height = height * ratio
      }
      const handBox = hnd.getBoundingClientRect()
      origin = [
        handBox.left - box.left + hnd.offsetWidth * 0.78,
        handBox.top - box.top + hnd.offsetHeight * 0.35,
      ]
      // Les points s'éteignent autour du texte, des boutons et de la mention Meta.
      const avoid = [...heroEl.querySelectorAll('.what,.btn,.ofc')].map((n) => {
        const b = n.getBoundingClientRect()
        return [b.left - box.left, b.top - box.top, b.right - box.left, b.bottom - box.top]
      })
      dots = []
      for (let i = 0; i * GRID < width; i++) {
        for (let j = 0; j * GRID < height; j++) {
          const noise = Math.sin(i * 12.9 + j * 78.2) * 43758
          if (noise - Math.floor(noise) < 0.25) continue
          const a = i * GRID + GRID / 2
          const b = j * GRID + GRID / 2
          const distance = Math.min(
            ...avoid.map((o) => Math.hypot(Math.max(o[0] - a, 0, a - o[2]), Math.max(o[1] - b, 0, b - o[3]))),
          )
          dots.push([
            a,
            b,
            Math.hypot(a - origin[0], b - origin[1]),
            clamp((distance - 6) / 40) * clamp((b - 70) / 40),
          ])
        }
      }
      baseCtx.setTransform(ratio, 0, 0, ratio, 0, 0)
      dots.forEach((q) => q[3] && dot(baseCtx, q, 0))
      paint(performance.now())
    }

    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(heroEl)
    measure()

    const loop = (now: number) => {
      frame = 0
      paint(now)
      if (visible && waves.length) frame = requestAnimationFrame(loop)
    }

    const buzz = (speed = 300) => {
      const now = performance.now()
      waves.push([now, speed], [now + (speed > 400 ? 170 : 420), speed])
      hnd.animate(
        [0, 1.1, -1.1, 0.9, -0.9, 0.6, -0.6, 0].map((r) => ({ transform: `rotate(${r}deg)` })),
        { duration: 460 },
      )
      if (!frame) frame = requestAnimationFrame(loop)
    }

    let intervalId = 0
    let intersection: IntersectionObserver | undefined

    if (!calm) {
      big.style.opacity = '0'

      // La main arrive, puis le téléphone vibre ; la bulle s'ouvre quand l'onde atteint le titre.
      const intro = async () => {
        await hnd.animate(
          [
            { transform: 'translateX(-90px)', opacity: 0 },
            { transform: 'none', opacity: 1 },
          ],
          { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)' },
        ).finished
        if (!alive) return
        const speed = 880
        const h = heroEl.getBoundingClientRect()
        const b = big.getBoundingClientRect()
        const ox = origin[0] + h.left
        const oy = origin[1] + h.top
        const cx = Math.min(Math.max(ox, b.left + b.width * 0.06), b.right)
        const cy = Math.min(Math.max(oy, b.top + b.height * 0.3), b.bottom)
        buzz(speed)
        await wait(Math.min(460, Math.max(340, (Math.hypot(cx - ox, cy - oy) / speed) * 1000 + 60)))
        if (!alive) return
        big.style.opacity = ''
        big.animate(
          [
            { transform: 'scale(.72)', opacity: 0 },
            { opacity: 1, offset: 0.45 },
            { transform: 'none', opacity: 1 },
          ],
          { duration: 320, easing: 'cubic-bezier(.2,1.1,.4,1)' },
        )
      }

      let began = false
      intersection = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting
          if (visible && !began) {
            began = true
            void intro()
            intervalId = window.setInterval(() => {
              if (visible && !document.hidden) buzz()
            }, 9000)
          }
        },
        { threshold: 0.2 },
      )
      intersection.observe(heroEl)
    }

    return () => {
      alive = false
      resizeObserver.disconnect()
      intersection?.disconnect()
      clearInterval(intervalId)
      cancelAnimationFrame(frame)
      big.style.opacity = ''
    }
  }, [hero, hand, headline, canvas])
}
