import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'

interface LogoProps {
  className?: string
  /** Destination du lien (le haut de la page d'accueil par défaut). */
  href?: string
  children?: ReactNode
}

/** Nom « Hira » en lien vers le haut de page. */
export function Logo({ className, href = '#hero', children = 'Hira' }: LogoProps) {
  return (
    <a
      className={cx(
        '-ml-px justify-self-start text-[24px] leading-6 tracking-[-.01em] no-underline',
        className,
      )}
      href={href}
    >
      {children}
    </a>
  )
}
