import { Section } from '../layout/Section'
import { Accordion } from '../ui/Accordion'
import { h2Class } from '../ui/SectionHead'
import { cx } from '../../lib/cx'

const QUESTIONS = [
  {
    question: 'Quand passer à mon propre numéro ?',
    answer:
      'Quand vous voulez écrire au nom de votre marque, répondre à vos clients ou lancer des campagnes. Il faut alors le forfait Starter ou plus.',
  },
  {
    question: 'Puis-je garder mon application WhatsApp Business ?',
    answer:
      "Oui, avec la version 2.24.17 ou plus récente. Meta limite alors le débit à 20 messages par seconde, exclut les appels et demande d'ouvrir l'application au moins tous les 14 jours environ. Un numéro WhatsApp personnel doit d'abord être libéré.",
  },
  {
    question: 'Combien de personnes puis-je contacter au début ?',
    answer:
      'Avec votre propre numéro, Meta autorise 250 personnes différentes par 24 heures. La limite passe à 2 000 après la vérification de votre entreprise, ou après 2 000 messages livrés de bonne qualité en 30 jours.',
  },
  {
    question: 'Pourquoi pas un simple QR code ?',
    answer:
      'Les outils à QR code automatisent WhatsApp Web, ce que WhatsApp interdit. Hira passe par la Cloud API officielle de Meta.',
  },
  {
    question: 'Comment se passe le paiement ?',
    answer:
      "Vous payez l'abonnement par Mobile Money en XAF, XOF et KES, ou par carte en euros et en dollars, sans prélèvement automatique. Avec votre propre numéro, Meta vous facture aussi les conversations, à son tarif et sans marge de notre part.",
  },
  {
    question: "Que deviennent mon numéro et mes données si j'arrête ?",
    answer:
      "Votre numéro et vos modèles restent à votre nom, et vous pouvez exporter vos données avant de partir. Si un paiement manque, les envois s'arrêtent, mais rien n'est supprimé.",
  },
]

export function Faq() {
  return (
    <Section
      id="faq"
      junction
      innerClassName="grid grid-cols-[minmax(0,320px)_minmax(0,1fr)] gap-16 max-[860px]:grid-cols-1 max-[860px]:gap-10"
    >
      <h2
        className={cx(
          h2Class,
          'max-w-[22ch] min-[861px]:sticky min-[861px]:top-28 min-[861px]:self-start max-[767px]:text-center',
        )}
      >
        Vos questions
      </h2>
      <div>
        {QUESTIONS.map(({ question, answer }, i) => (
          <Accordion
            key={question}
            summary={question}
            defaultOpen={i === 0}
            revealSummary
            className="border-b border-ink-a10"
            summaryClassName={cx(
              'relative items-center justify-between gap-5 pb-6 text-[18px] leading-[27px] tracking-[-.198px] transition-colors duration-300 hover:text-brand',
              i === 0 ? 'pt-2.5' : 'pt-6',
              // Le « + » : barre horizontale fixe (::after), barre verticale qui pivote à l'ouverture (::before).
              "after:h-[15px] after:w-[15px] after:flex-none after:[background:linear-gradient(var(--color-ink),var(--color-ink))_50%/15px_1.4px_no-repeat,linear-gradient(var(--color-ink),var(--color-ink))_50%/1.4px_15px_no-repeat] group-[.ouv]/acc:after:[background:linear-gradient(var(--color-ink),var(--color-ink))_50%/15px_1.4px_no-repeat] after:content-['']",
              "before:absolute before:right-[6.8px] before:top-1/2 before:h-[15px] before:w-[1.4px] before:bg-ink before:transition-transform before:duration-[600ms] before:ease-[cubic-bezier(.3,.5,.1,1)] before:content-[''] group-[.ouv]/acc:before:rotate-90",
              i === 0 ? 'before:-mt-[14.5px]' : 'before:-mt-[7.5px]',
            )}
          >
            <p className="max-w-[60ch] pb-6 text-[16px] leading-6 text-ink-a65">{answer}</p>
          </Accordion>
        ))}
      </div>
    </Section>
  )
}
