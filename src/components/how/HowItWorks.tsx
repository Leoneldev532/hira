import { links } from '../../data/links'
import { Section } from '../layout/Section'
import { SectionHead } from '../ui/SectionHead'
import { ButtonLink } from '../ui/Button'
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
    <Section id="how" first>
      <SectionHead
        title="De la commande au message WhatsApp,"
        accent="en trois étapes"
        spacing="mb-14 max-[767px]:mb-10"
        inlineAccent
        lead="Prenons un exemple : Awa passe la commande #3012 sur votre boutique en ligne. Voici comment elle est prévenue."
      >
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <ButtonLink variant="light" href={links.register}>
            Créer un compte
            <ArrowRight />
          </ButtonLink>
        </div>
      </SectionHead>
      <ol className="grid grid-cols-3 gap-x-10 gap-y-8 max-[1000px]:grid-cols-1 max-[600px]:gap-11">
        {STEPS.map(({ Illustration, title, text }, i) => (
          <li
            key={title}
            className="group max-[1000px]:grid max-[1000px]:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] max-[1000px]:content-center max-[1000px]:gap-x-8 max-[600px]:block"
          >
            <Illustration className="mb-[22px] block h-auto w-full max-[1000px]:row-[1/3] max-[1000px]:m-0 max-[600px]:mb-[18px]" />
            <h3 className="flex gap-3 text-[18px] leading-[27px] font-normal tracking-[-.198px] max-[1000px]:self-end">
              <b className="font-normal tracking-normal text-brand">{i + 1}</b>
              {title}
            </h3>
            <p className="mt-2 text-[16px] leading-6 tracking-[-.176px] text-ink-a60">{text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
