import { useEffect, type ReactNode } from 'react'
import { links } from '../../data/links'
import { Logo } from '../ui/Logo'
import metaBadge from '../../assets/meta-tech-provider.png'

const FEATURES = [
  {
    title: "Numéros et clés d'accès",
    text: 'Branchez vos numéros et créez des clés limitées à une seule de vos entreprises.',
  },
  {
    title: 'Journaux de livraison',
    text: "Suivez chaque message, de l'envoi jusqu'à la lecture.",
  },
  {
    title: 'Webhooks signés',
    text: 'Nouvelles tentatives automatiques après 10 secondes, 1, 5 puis 15 minutes.',
  },
  {
    title: 'Facturation claire',
    text: 'Payez par Mobile Money ou par carte, sans marge sur les conversations Meta.',
  },
]

interface AuthLayoutProps {
  /** Titre de l'onglet du navigateur. */
  documentTitle: string
  title: string
  subtitle: string
  children: ReactNode
  /** Phrase et lien pour passer à l'autre page (« Déjà un compte ? Se connecter »). */
  switchPrompt: string
  switchLabel: string
  switchHref: string
}

/** Page d'accès : formulaire à gauche, ce que contient le compte à droite (dessous sur mobile). */
export function AuthLayout({
  documentTitle,
  title,
  subtitle,
  children,
  switchPrompt,
  switchLabel,
  switchHref,
}: AuthLayoutProps) {
  useEffect(() => {
    const previous = document.title
    document.title = documentTitle
    return () => {
      document.title = previous
    }
  }, [documentTitle])

  return (
    <div className="grid min-h-svh grid-cols-[minmax(0,1fr)_minmax(0,1fr)] max-[960px]:grid-cols-1">
      <main id="main" className="flex flex-col border-r border-ink-a10 bg-white max-[960px]:border-r-0">
        <header className="flex items-center justify-between gap-4 border-b border-ink-a10 px-[39px] py-4 max-[767px]:px-5">
          <Logo href="#/">
            Hira
            <span className="ml-2.5 inline-block border border-current px-1.5 py-[3px] align-[4px] font-mono text-[11px] leading-[14px] tracking-[.2px] uppercase">
              Beta
            </span>
          </Logo>
          <nav className="flex items-center gap-5 font-mono text-[14px] leading-5 tracking-[-.154px] uppercase">
            <a className="text-ink no-underline hover:text-brand" href="#/">
              Accueil
            </a>
            <a className="text-ink no-underline hover:text-brand max-[560px]:hidden" href={links.docs}>
              Documentation
            </a>
          </nav>
        </header>

        <div className="flex flex-1 items-center px-[39px] py-14 max-[767px]:px-5 max-[767px]:py-10">
          <div className="mx-auto w-full max-w-[460px]">
            <h1 className="m-0 text-[36px] leading-[40px] font-normal tracking-[-.9px] text-balance max-[767px]:text-[28px] max-[767px]:leading-[31px] max-[767px]:tracking-[-.7px]">
              {title}
            </h1>
            <p className="mt-3 max-w-none text-[18px] leading-[27px] tracking-[-.198px] text-ink-a65">
              {subtitle}
            </p>
            <div className="mt-8">{children}</div>
            <p className="mt-6 max-w-none text-[16px] leading-6 text-ink-a65">
              {switchPrompt}{' '}
              <a
                className="inline-block py-1 text-brand underline decoration-1 underline-offset-4 hover:text-ink"
                href={switchHref}
              >
                {switchLabel}
              </a>
            </p>
          </div>
        </div>

        <footer className="flex flex-wrap gap-x-6 gap-y-1 border-t border-ink-a10 px-[39px] py-4 text-[14px] leading-5 text-ink-a60 max-[767px]:px-5">
          <a className="text-inherit hover:text-ink" href={links.terms}>
            Conditions d'utilisation
          </a>
          <a className="text-inherit hover:text-ink" href={links.privacy}>
            Confidentialité
          </a>
          <span className="ml-auto max-[560px]:ml-0">© 2026 LocalTech Studio LLC</span>
        </footer>
      </main>

      <aside className="relative isolate flex items-center overflow-hidden bg-green-91 px-[39px] py-14 max-[767px]:px-5 max-[767px]:py-12">
        <div
          className="absolute inset-0 -z-1 bg-(image:--mesh) bg-cover bg-[position:50%_100%]"
          aria-hidden="true"
        />
        <div className="mx-auto w-full max-w-[460px]">
          <h2 className="m-0 text-[32px] leading-[35px] font-normal tracking-[-.8px] text-balance max-[767px]:text-[24px] max-[767px]:leading-[26.4px] max-[767px]:tracking-[-.6px]">
            Votre API WhatsApp, <span className="text-brand">sous contrôle.</span>
          </h2>
          <p className="mt-3 max-w-none text-[16px] leading-6 tracking-[-.176px] text-sage-16-2">
            Gérez vos envois, vos clés, vos webhooks et vos journaux au même endroit.
          </p>
          <ol className="mt-8 border-t border-ink-a20">
            {FEATURES.map(({ title: featureTitle, text }, i) => (
              <li
                key={featureTitle}
                className="grid grid-cols-[28px_minmax(0,1fr)] gap-3 border-b border-ink-a20 py-5"
              >
                <span className="font-mono text-[14px] leading-6 text-brand">{i + 1}</span>
                <div>
                  <h3 className="text-[18px] leading-[27px] font-normal tracking-[-.198px]">
                    {featureTitle}
                  </h3>
                  <p className="mt-1 max-w-none text-[16px] leading-6 tracking-[-.176px] text-sage-16-2">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <img
            className="mt-8 block h-auto w-[171px]"
            src={metaBadge}
            width={732}
            height={136}
            alt="Meta Tech Provider"
          />
        </div>
      </aside>
    </div>
  )
}
