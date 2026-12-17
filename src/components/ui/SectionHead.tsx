import type { ReactNode } from 'react'

interface SectionHeadProps {
  title: string
  /** Fin du titre, mise en valeur. */
  accent: string
  lead: string
  children?: ReactNode
}

/** Titre, phrase d'introduction et, au besoin, boutons d'une section. */
export function SectionHead({ title, accent, lead, children }: SectionHeadProps) {
  return (
    <div className="hd0">
      <h2>
        {`${title} `}
        <span>{accent}</span>
      </h2>
      <p className="lead">{lead}</p>
      {children}
    </div>
  )
}
