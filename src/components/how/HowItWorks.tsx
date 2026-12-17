import { links } from '../../data/links'
import { Section } from '../layout/Section'
import { SectionHead } from '../ui/SectionHead'
import { ArrowRight } from '../ui/icons'
import { AccountIllustration } from './illustrations/AccountIllustration'
import { MessagesIllustration } from './illustrations/MessagesIllustration'
import { DeliveryIllustration } from './illustrations/DeliveryIllustration'

const STEPS = [
  {
    Illustration: AccountIllustration,
    title: 'Créez votre compte',
    text: "Confirmez votre e-mail, puis créez votre clé API dans le portail. L'essai dure 14 jours, sans carte.",
  },
  {
    Illustration: MessagesIllustration,
    title: 'Choisissez le message',
    text: 'Commande, paiement ou code de vérification : le texte est déjà écrit.',
  },
  {
    Illustration: DeliveryIllustration,
    title: 'Votre client le reçoit',
    text: "Votre site appelle l'API et le message part du numéro Hira. Vous n'avez pas de compte Meta Business à créer.",
  },
]

/** De la commande au message WhatsApp, en trois étapes illustrées. */
export function HowItWorks() {
  return (
    <Section id="how">
      <SectionHead
        title="De la commande au message WhatsApp,"
        accent="en trois étapes"
        lead="Prenons un exemple : Awa passe la commande #3012 sur votre boutique en ligne. Voici comment elle est prévenue."
      >
        <div className="acts">
          <a className="btn l" href={links.register}>
            Créer un compte
            <ArrowRight />
          </a>
        </div>
      </SectionHead>
      <ol className="cut">
        {STEPS.map(({ Illustration, title, text }, i) => (
          <li key={title}>
            <Illustration className="ill" />
            <h3>
              <b>{i + 1}</b>
              {title}
            </h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
