import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'

interface SectionHeadProps {
  title: string
  /** Fin du titre, mise en valeur. */
  accent: string
  lead: string
  /** Marge sous l'en-tête, en classes Tailwind (56 px par défaut). */
  spacing?: string
  /** Le titre garde son accent sur la même ligne que le début. */
  inlineAccent?: boolean
  children?: ReactNode
}

/** Classes communes aux titres de section (h2). */
export const h2Class =
  'm-0 text-[44px] leading-[48.4px] font-normal tracking-[-1.1px] text-balance ' +
  'max-[767px]:text-[24px] max-[767px]:leading-[26.4px] max-[767px]:tracking-[-.6px]'

/** Phrase d'introduction sous un titre. */
export const leadClass =
  'mt-5 max-w-[576px] text-[18px] leading-[27px] tracking-[-.198px] text-ink-a65 text-balance max-[767px]:mt-4'

/** Titre, phrase d'introduction et, au besoin, boutons d'une section. */
export function SectionHead({
  title,
  accent,
  lead,
  spacing = 'mb-14',
  inlineAccent = false,
  children,
}: SectionHeadProps) {
  return (
    <div className={cx('flex flex-col items-center text-center', spacing)}>
      <h2 className={cx(h2Class, 'max-w-[642px]')}>
        {`${title} `}
        <span className={cx('text-brand', inlineAccent ? 'inline' : 'inline-block')}>{accent}</span>
      </h2>
      <p className={leadClass}>{lead}</p>
      {children}
    </div>
  )
}
