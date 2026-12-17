import { useRef, useState } from 'react'
import { links } from '../../data/links'
import { useHeaderTint } from '../../hooks/useHeaderTint'

const NAV: { label: string; href: string; className?: string }[] = [
  { label: 'Comment ça marche', href: '#how' },
  { label: 'Développeurs', href: '#developpeurs' },
  { label: 'Tarifs', href: '#tarifs' },
  { label: 'Docs', href: links.docs },
  { label: 'FAQ', href: '#faq' },
  { label: 'Connexion', href: links.login, className: 'x' },
]

/** En-tête fixe : transparent en haut, barre encadrée au défilement, menu déroulant sur mobile. */
export function Header() {
  const header = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  useHeaderTint(header)

  return (
    <header id="top" ref={header}>
      <div className="bar">
        <a className="logo" href="#hero">
          Hira<span className="beta">Beta</span>
        </a>
        <nav
          id="nav"
          aria-label="Principale"
          className={open ? 'open' : undefined}
          onClick={(e) => {
            if ((e.target as Element).closest('a')) setOpen(false)
          }}
        >
          {NAV.map((item) => (
            <a key={item.label} className={item.className} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="cta">
          <a className="btn o" href={links.login}>
            Connexion
          </a>
          <a className="btn" href={links.register}>
            Commencer
          </a>
        </div>
        <button id="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen((v) => !v)}>
          Menu
        </button>
      </div>
    </header>
  )
}
