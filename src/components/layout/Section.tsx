import { useRef, type ReactNode } from 'react'
import { Junction, type JunctionHandle } from './Junction'
import { useTextReveal } from '../../hooks/useTextReveal'
import { cx } from '../../lib/cx'

interface SectionProps {
  id: string
  /** Classes de la balise <section>, en plus de l'espacement habituel. */
  className?: string
  /** Classes du conteneur interne centré. */
  innerClassName?: string
  /** Ajoute la ligne de jonction en queue de bulle au-dessus de la section. */
  junction?: boolean
  /** Première section du cadre : pas de trait au-dessus. */
  first?: boolean
  /** Trait visible au-dessus (sinon la place du trait reste réservée, mais invisible). */
  ruled?: boolean
  /** `false` pour poser le contenu tel quel, sans conteneur centré. */
  wrapper?: boolean
  /** `false` pour une section qui règle elle-même son espacement vertical. */
  band?: boolean
  children: ReactNode
}

/** Section de la page : jonction, révélation du texte mot à mot, conteneur centré. */
export function Section({
  id,
  className,
  innerClassName,
  junction = false,
  first = false,
  ruled = false,
  wrapper = true,
  band = true,
  children,
}: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const junctionRef = useRef<JunctionHandle | null>(null)
  useTextReveal(ref, junctionRef)

  return (
    <section
      id={id}
      ref={ref}
      className={cx(
        'relative',
        !first && (ruled ? 'border-t border-ink-a10' : 'border-t border-transparent'),
        band && 'py-16 max-[767px]:py-12',
        className,
      )}
    >
      {junction && <Junction handle={junctionRef} />}
      {wrapper ? (
        <div className={cx('mx-auto w-full px-[39px] max-[767px]:px-[19px]', innerClassName)}>{children}</div>
      ) : (
        children
      )}
    </section>
  )
}
