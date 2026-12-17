import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cx } from '../../lib/cx'
import { prefersReducedMotion } from '../../lib/motion'

interface AccordionProps {
  summary: ReactNode
  defaultOpen?: boolean
  /** Classes de la balise <details>. Elle porte le groupe `acc` : `group-[.ouv]/acc:` = ouvert. */
  className?: string
  /** Classes de la ligne cliquable. */
  summaryClassName?: string
  /** Le texte de la ligne cliquable fait partie de la révélation mot à mot. */
  revealSummary?: boolean
  children: ReactNode
}

/**
 * Accordéon natif (<details>) dont la hauteur glisse à l'ouverture et à la fermeture.
 * Le mouvement peut être inversé en route : on repart de la hauteur et de l'opacité courantes.
 */
export function Accordion({
  summary,
  defaultOpen = false,
  className,
  summaryClassName,
  revealSummary = false,
  children,
}: AccordionProps) {
  const details = useRef<HTMLDetailsElement>(null)
  const clip = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const animations = useRef<Animation[] | null>(null)
  const target = useRef(defaultOpen)
  const [expanded, setExpanded] = useState(defaultOpen)

  const set = (next: boolean) => {
    const d = details.current
    const o = clip.current
    const n = content.current
    if (!d || !o || !n || next === target.current) return

    const from = d.open ? o.getBoundingClientRect().height : 0
    const opacity = d.open ? Number(getComputedStyle(n).opacity) : 0
    target.current = next
    d.open = true
    setExpanded(next)
    animations.current?.forEach((a) => a.cancel())

    const full = n.offsetHeight
    const to = next ? full : 0
    if (prefersReducedMotion()) {
      d.open = next
      return
    }

    const timing: KeyframeAnimationOptions = {
      duration: Math.min(800, Math.max(600, 540 + full * 0.4)),
      easing: 'cubic-bezier(.3,.5,.1,1)',
      fill: 'both',
    }
    const run = [
      o.animate([{ height: from + 'px' }, { height: to + 'px' }], timing),
      n.animate([{ opacity }, { opacity: next ? 1 : 0 }], {
        ...timing,
        duration: (timing.duration as number) * (next ? 1 : 0.7),
      }),
    ]
    animations.current = run
    run[0].finished
      .then(() => {
        if (animations.current !== run) return
        d.open = next
        run.forEach((a) => a.cancel())
        animations.current = null
      })
      .catch(() => {})
    run[1].finished.catch(() => {})
  }

  // Ouverture ou fermeture par un autre moyen que le clic (recherche dans la page, par exemple).
  useEffect(() => {
    const d = details.current
    if (!d) return
    const sync = () => {
      if (!animations.current && d.open !== target.current) {
        target.current = d.open
        setExpanded(d.open)
      }
    }
    d.addEventListener('toggle', sync)
    return () => d.removeEventListener('toggle', sync)
  }, [])

  return (
    <details ref={details} open={defaultOpen} className={cx('group/acc', expanded && 'ouv', className)}>
      <summary
        className={summaryClassName}
        data-reveal={revealSummary || undefined}
        onClick={(e) => {
          e.preventDefault()
          set(!target.current)
        }}
      >
        {summary}
      </summary>
      <div className="overflow-hidden" ref={clip}>
        <div className="flow-root" ref={content}>
          {children}
        </div>
      </div>
    </details>
  )
}
