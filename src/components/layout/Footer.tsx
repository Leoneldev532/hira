import { links } from '../../data/links'
import { Logo } from '../ui/Logo'
import metaBadge from '../../assets/meta-tech-provider.png'

interface FooterColumn {
  title: string
  links: { label: string; href: string }[]
}

const COLUMNS: FooterColumn[] = [
  {
    title: 'Produit',
    links: [
      { label: 'Forfait Relay', href: links.relay },
      { label: 'Comment ça marche', href: '#how' },
      { label: 'Quel numéro choisir', href: '#usages' },
      { label: 'Tarifs', href: '#tarifs' },
    ],
  },
  {
    title: 'Documentation',
    links: [
      { label: 'Démarrage rapide', href: links.quickstart },
      { label: 'Plans et facturation', href: links.billing },
      { label: "Codes d'erreur", href: links.errors },
      { label: 'Agents IA et MCP', href: links.mcp },
      { label: 'OpenAPI', href: links.openapi },
      { label: 'English docs', href: links.docsEn },
    ],
  },
  {
    title: 'Compte',
    links: [
      { label: 'Créer un compte', href: links.register },
      { label: 'Connexion', href: links.login },
    ],
  },
  {
    title: 'Légal',
    links: [
      { label: "Conditions d'utilisation", href: links.terms },
      { label: 'Confidentialité', href: links.privacy },
      { label: 'Contact', href: links.contact },
    ],
  },
]

export function Footer() {
  return (
    <footer className="bg-black py-14 text-white">
      <div className="mx-auto w-full max-w-[1240px] px-10 max-[767px]:px-5">
        <div className="grid grid-cols-[minmax(0,1.6fr)_repeat(4,minmax(0,1fr))] gap-x-8 gap-y-12 max-[860px]:grid-cols-2">
          <div className="max-[860px]:col-span-full">
            <Logo />
            <p className="mt-2.5 max-w-[30ch] text-[14px] leading-[21px] text-neutral-82">
              Vos messages passent par la Cloud API officielle de WhatsApp.
            </p>
            <img
              className="mt-5 block h-auto w-[171px]"
              src={metaBadge}
              width={732}
              height={136}
              alt="Meta Tech Provider"
            />
          </div>
          {COLUMNS.map((column) => (
            <div key={column.title}>
              <h3 className="mb-3 font-mono text-[12px] leading-4 font-normal tracking-[.6px] text-white-a50 uppercase">
                {column.title}
              </h3>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      className="inline-flex min-h-8 items-center font-mono text-[14px] leading-5 font-normal tracking-[-.154px] text-neutral-82 uppercase no-underline hover:text-white hover:underline max-[767px]:min-h-10"
                      href={link.href}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-12 max-w-[30ch] text-[14px] leading-[21px] text-neutral-82">
          © 2026 LocalTech Studio LLC
        </p>
      </div>
    </footer>
  )
}
