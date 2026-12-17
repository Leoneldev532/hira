import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import { cx } from '../../lib/cx'

const base =
  'items-center justify-center gap-2 border font-mono text-[14px] font-normal uppercase no-underline ' +
  'rounded-none tracking-[-.154px] [&_svg]:size-4 [&_svg]:flex-none [&_svg]:fill-none [&_svg]:stroke-current ' +
  '[&_svg]:stroke-[1.6] [&_svg]:[stroke-linecap:square]'

/** Tailles : boutons de page, boutons du héros (plus larges), boutons de l'en-tête (compacts). */
const sizes = {
  page: 'inline-flex min-h-[45.6px] px-5 py-3 leading-5',
  hero: 'inline-flex min-h-[45.6px] px-6 py-3 leading-5',
  header: 'inline-flex min-h-[34.6px] px-2 py-1.5 leading-[21px] max-[1040px]:min-h-10',
  menu: 'hidden min-h-[34.6px] px-2 py-1.5 leading-[21px] max-[1040px]:flex max-[1040px]:min-h-10',
}

/** Couleurs : une variante par contexte (page claire, héros sombre, en-tête qui change de teinte). */
const variants = {
  dark: 'border-ink bg-ink text-white hover:border-brand hover:bg-brand hover:text-white',
  light: 'border-ink-a20 bg-white text-ink hover:border-ink hover:bg-neutral-95 hover:text-ink',
  lightStrong: 'border-ink-a28 bg-white text-ink hover:border-ink hover:bg-neutral-95 hover:text-ink',
  hero:
    'border-white bg-white text-ink hover:border-mint-light hover:bg-mint-light hover:text-green-10 ' +
    'focus-visible:shadow-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-mint-light',
  heroGhost:
    'border-white-a45 bg-transparent text-white hover:border-white hover:bg-brand-deep hover:text-white ' +
    'focus-visible:shadow-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-mint-light',
  headerSolid:
    'border-white bg-white text-ink hover:border-mint-light hover:bg-mint-light ' +
    '[header.lt_&]:border-ink [header.lt_&]:bg-ink [header.lt_&]:text-white ' +
    '[header.lt_&]:hover:border-brand [header.lt_&]:hover:bg-brand [header.lt_&]:hover:text-white',
  send:
    'border-black bg-black text-white hover:border-brand hover:bg-brand ' +
    'disabled:cursor-default disabled:border-sage-85 disabled:bg-sage-85 disabled:text-sage-31',
  copy: 'border-ink-a20 bg-white text-black hover:border-black',
  headerMenu: 'border-current bg-transparent text-inherit',
  headerOutline:
    'border-white-a30 bg-transparent text-inherit hover:border-white hover:bg-white hover:text-black ' +
    '[header.lt_&]:border-ink-a20 [header.lt_&]:hover:border-brand [header.lt_&]:hover:bg-brand ' +
    '[header.lt_&]:hover:text-white max-[560px]:hidden',
}

export type ButtonVariant = keyof typeof variants
export type ButtonSize = keyof typeof sizes

interface Common {
  variant?: ButtonVariant
  size?: ButtonSize
}

export const buttonClasses = ({ variant = 'dark', size = 'page' }: Common, extra?: string) =>
  cx(base, sizes[size], variants[variant], extra)

/** Lien qui a l'aspect d'un bouton. */
export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={buttonClasses({ variant, size }, className)} {...props} />
}

/** Vrai bouton. */
export function Button({
  variant,
  size,
  className,
  ...props
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={buttonClasses({ variant, size }, className)} {...props} />
}
