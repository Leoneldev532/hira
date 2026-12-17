import { useEffect, type RefObject } from 'react'
import { clamp, prefersReducedMotion } from '../lib/motion'
import type { JunctionHandle } from '../components/layout/Junction'

/** Un bloc de texte découpé en mots : chaque mot est enveloppé dans un <lu-m>. */
interface Block {
  element: Element
  words: HTMLElement[]
}

const TEXT_SELECTOR = 'h2,h3,p,[data-reveal]'
/** Zones où le texte reste fixe : téléphones, portail, prix animés, illustrations. */
const EXCLUDED = '[data-static],svg,[aria-hidden=true]'

/** Mot en cours d'allumage : dégradé qui avance avec `--p` (position) et `--s` (largeur du faisceau). */
const WORD_CLASS =
  '[--lu:var(--color-mint-lit)] bg-[linear-gradient(102deg,currentColor_calc(var(--p,-9999px)-var(--s,1px)),var(--lu)_calc(var(--p,-9999px)-var(--s,1px)*.55),transparent_var(--p,-9999px))] bg-clip-text [-webkit-text-fill-color:transparent]'
const NIGHT_WORD_CLASS = `${WORD_CLASS} [--lu:var(--color-green-75)]`

const easeInOut = (v: number) => v * v * v * (v * (v * 6 - 15) + 10)

/** Remet le texte d'origine : les mots enveloppés redeviennent de simples nœuds texte. */
const restore = (blocks: Block[]) =>
  blocks.forEach(({ element, words }) => {
    words.forEach((w) => w.replaceWith(...w.childNodes))
    element.normalize()
    element.querySelectorAll('*').forEach((child) => child.normalize())
  })

/** Enveloppe chaque mot des textes d'une section, sans en changer la mise en page. */
const splitWords = (section: Element): Block[] => {
  const elements = [...section.querySelectorAll(TEXT_SELECTOR)].filter(
    (e) => !e.closest(EXCLUDED) && !(e.tagName === 'P' && e.closest('details:not([open])')),
  )
  return elements.map((element) => {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
    const nodes: Text[] = []
    const words: HTMLElement[] = []
    while (walker.nextNode()) {
      const node = walker.currentNode as Text
      if (node.data.trim()) nodes.push(node)
    }
    const night = element.closest('[data-night]')
    nodes.forEach((node) => {
      // Dans une ligne flexible ou en grille, les mots restent groupés dans un seul élément.
      const parent = node.parentNode as Element
      if (/flex|grid/.test(getComputedStyle(parent).display)) {
        const wrapper = document.createElement('span')
        node.replaceWith(wrapper)
        wrapper.append(node)
      }
      const fragment = document.createDocumentFragment()
      node.data.split(/([ \n\t]+)/).forEach((part) => {
        if (!part) return
        if (/^[ \n\t]+$/.test(part)) return void fragment.append(part)
        const word = document.createElement('lu-m')
        word.className = night ? NIGHT_WORD_CLASS : WORD_CLASS
        word.textContent = part
        fragment.append(word)
        words.push(word)
      })
      node.replaceWith(fragment)
    })
    return { element, words }
  })
}

/**
 * Textes d'une section : un seul faisceau les traverse, chaque mot s'allume quand il le croise.
 * Avant le premier bloc, la lumière court sur la jonction, passe dans la queue de bulle, puis allume le bloc.
 */
export function useTextReveal(
  section: RefObject<HTMLElement | null>,
  junction: RefObject<JunctionHandle | null>,
): void {
  useEffect(() => {
    const sec = section.current
    if (!sec || prefersReducedMotion()) return

    let rest = splitWords(sec)
    let alive = true

    const sweep = (group: Block[]) => {
      const all = group.flatMap((b) => b.words)
      const spans = all.map((l) => {
        const r = l.getBoundingClientRect()
        return [r.left, r.width]
      })
      const lo = Math.min(...spans.map((p) => p[0]))
      const W = Math.max(...spans.map((p) => p[0] + p[1])) - lo
      const S = W * 2.2
      const hi = lo + W + S + 40
      all.forEach((l) => l.style.setProperty('--s', S + 'px'))
      const start = performance.now()
      const D = 360
      const step = (now: number) => {
        if (!alive) return
        const u = clamp((now - start) / D)
        const b = lo + (hi - lo) * u
        all.forEach((l, i) => l.style.setProperty('--p', b - spans[i][0] + 'px'))
        if (u < 1) requestAnimationFrame(step)
        else restore(group)
      }
      requestAnimationFrame(step)
    }

    /** La lumière court sur la ligne depuis les deux bords, passe dans la queue, puis rend la main. */
    const spark = (lk: JunctionHandle) =>
      new Promise<void>((resolve) => {
        const W = lk.width()
        const start = performance.now()
        const A = 190
        const B = 300
        const G = lk.glowStops
        let said = false
        const frame = (now: number) => {
          if (!alive) return
          const t = now - start
          const u = clamp(t / A)
          const p = ((1 - Math.pow(1 - u, 1.8)) * W) / 2
          const v = clamp((t - A * 0.55) / B)
          // La ligne glisse vers la forme de la queue, d'un seul mouvement, et s'y arrête.
          lk.k = easeInOut(v)
          lk.draw()
          const T = Math.min(300, W * 0.32) / W
          const c = p / W
          const j = clamp((u - 0.8) / 0.2)
          ;[c - T, c, c + 0.0001, 1 - c - 0.0001, 1 - c, 1 - c + T].forEach((o, i) =>
            G[i].setAttribute('offset', String(clamp(o))),
          )
          ;[2, 3].forEach((i) => G[i].setAttribute('stop-opacity', String(j)))
          lk.glow.style.opacity = String(Math.min(clamp(t / 60), 1 - easeInOut(clamp((t - A - 120) / 320))))
          if (!said && t > A * 0.9) {
            said = true
            resolve()
          }
          if (t < A + B + 160) requestAnimationFrame(frame)
          else {
            lk.k = 1
            lk.draw()
            lk.glow.style.opacity = '0'
          }
        }
        requestAnimationFrame(frame)
      })

    let lit = false
    const check = () => {
      if (!rest.length) return
      const box = sec.getBoundingClientRect()
      const V = innerHeight
      const atEnd = scrollY + V >= document.documentElement.scrollHeight - 4
      if (box.bottom < 0) {
        restore(rest)
        rest = []
        return
      }
      const first = rest[0].element.getBoundingClientRect().top
      if (first > V * (atEnd ? 1 : 0.76)) return
      const group = rest.filter((b) => b.element.getBoundingClientRect().top < V * 1.8)
      rest = rest.filter((b) => !group.includes(b))
      const lk = junction.current
      if (lit || !lk) sweep(group)
      else {
        lit = true
        void spark(lk).then(() => sweep(group))
      }
    }

    addEventListener('scroll', check, { passive: true })
    addEventListener('resize', check)
    check()

    return () => {
      alive = false
      removeEventListener('scroll', check)
      removeEventListener('resize', check)
      restore(rest)
    }
  }, [section, junction])
}
