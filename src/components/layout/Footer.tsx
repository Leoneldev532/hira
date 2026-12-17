import { links } from '../../data/links'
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
    <footer>
      <div className="w">
        <div className="ft">
          <div>
            <a className="logo" href="#hero">
              Hira
            </a>
            <p>Vos messages passent par la Cloud API officielle de WhatsApp.</p>
            <img className="mtp" src={metaBadge} width={732} height={136} alt="Meta Tech Provider" />
          </div>
          {COLUMNS.map((column) => (
            <div key={column.title}>
              <h3>{column.title}</h3>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="leg">© 2026 LocalTech Studio LLC</p>
      </div>
    </footer>
  )
}
