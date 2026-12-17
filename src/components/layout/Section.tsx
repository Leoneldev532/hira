import { useRef, type ReactNode } from 'react'
import { Junction, type JunctionHandle } from './Junction'
import { useTextReveal } from '../../hooks/useTextReveal'

interface SectionProps {
  id: string
  /** Classe de la section (« band » par défaut). */
  className?: string
  /** Ajoute la ligne de jonction en queue de bulle au-dessus de la section. */
  junction?: boolean
  /** Classes du conteneur interne (« w » par défaut) ; `false` pour poser le contenu tel quel. */
  wrapper?: string | false
  children: ReactNode
}

/** Section de la page : jonction, révélation du texte mot à mot, conteneur centré. */
export function Section({ id, className = 'band', junction = false, wrapper = 'w', children }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const junctionRef = useRef<JunctionHandle | null>(null)
  useTextReveal(ref, junctionRef)

  return (
    <section id={id} className={className || undefined} ref={ref}>
      {junction && <Junction handle={junctionRef} />}
      {wrapper === false ? children : <div className={wrapper}>{children}</div>}
    </section>
  )
}
