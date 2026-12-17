import { useRef, useState } from 'react'
import { links } from '../../data/links'
import { useHeaderTint } from '../../hooks/useHeaderTint'
import { Button, ButtonLink } from '../ui/Button'
import { Logo } from '../ui/Logo'

const NAV: { label: string; href: string; mobileOnly?: boolean }[] = [
  { label: 'Comment ça marche', href: '#how' },
  { label: 'Développeurs', href: '#developpeurs' },
  { label: 'Tarifs', href: '#tarifs' },
  { label: 'Docs', href: links.docs },
  { label: 'FAQ', href: '#faq' },
  { label: 'Connexion', href: links.login, mobileOnly: true },
]

/**
 * En-tête fixe. Le hook `useHeaderTint` ajoute `lt` (fond clair) ou `on` (fond vert, page défilée)
 * sur la balise, et les classes ci-dessous s'y adaptent.
 */
export function Header() {
  const header = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  useHeaderTint(header)

  return (
    <header
      id="top"
      ref={header}
      className={
        'pointer-events-none fixed inset-x-0 top-4 z-20 text-white [--hb:transparent] [--hl:transparent] ' +
        'max-[560px]:top-2.5 [&.on]:[--hb:var(--color-brand)] [&.on]:[--hl:var(--color-white-a28)] ' +
        '[&.lt]:text-black [&.lt]:[--hb:var(--color-white)] [&.lt]:[--hl:var(--color-ink-a10)] ' +
        'max-[1040px]:[&:not(.on):not(.lt):has(nav.open)]:[--hb:var(--color-brand)] ' +
        'max-[1040px]:[&:not(.on):not(.lt):has(nav.open)]:[--hl:var(--color-white-a28)]'
      }
    >
      <div
        className={
          'pointer-events-auto relative mx-auto grid min-h-[52.2px] w-full max-w-[1240px] grid-cols-[1fr_auto_1fr] ' +
          'items-center gap-2 border border-(--hl) bg-(--hb) px-[39px] py-2 transition-[background,border-color,color] ' +
          'duration-250 max-[1239px]:w-[calc(100%-16px)] max-[1239px]:px-[31px] max-[1040px]:grid-cols-[1fr_auto_auto] ' +
          'max-[767px]:px-[11px]'
        }
      >
        <Logo className="whitespace-nowrap">
          Hira
          <span className="ml-2.5 inline-block border border-current px-1.5 py-[3px] align-[4px] font-mono text-[11px] leading-[14px] tracking-[.2px] uppercase">
            Beta
          </span>
        </Logo>
        <nav
          id="nav"
          aria-label="Principale"
          className={
            'flex gap-5 max-[1040px]:absolute max-[1040px]:top-full max-[1040px]:right-[-1px] max-[1040px]:left-[-1px] ' +
            'max-[1040px]:flex-col max-[1040px]:gap-0 max-[1040px]:border max-[1040px]:border-t-0 ' +
            'max-[1040px]:border-(--hl) max-[1040px]:bg-(--hb) max-[1040px]:px-4 max-[1040px]:pt-2 max-[1040px]:pb-4 ' +
            (open ? 'max-[1040px]:flex' : 'max-[1040px]:hidden')
          }
          onClick={(e) => {
            if ((e.target as Element).closest('a')) setOpen(false)
          }}
        >
          {NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={
                'items-center px-2 font-mono text-[14px] leading-5 font-normal tracking-[-.154px] uppercase ' +
                'no-underline hover:underline hover:underline-offset-6 min-h-9 max-[1040px]:min-h-11 ' +
                (item.mobileOnly ? 'hidden max-[560px]:flex' : 'flex')
              }
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex gap-2 justify-self-end">
          <ButtonLink variant="headerOutline" size="header" href={links.login}>
            Connexion
          </ButtonLink>
          <ButtonLink variant="headerSolid" size="header" href={links.register}>
            Commencer
          </ButtonLink>
        </div>
        <Button
          id="menu"
          variant="headerMenu"
          size="menu"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen((v) => !v)}
        >
          Menu
        </Button>
      </div>
    </header>
  )
}
