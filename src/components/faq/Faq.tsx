import { Section } from '../layout/Section'
import { Accordion } from '../ui/Accordion'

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
    <Section id="faq" junction wrapper="w fq">
      <h2>Vos questions</h2>
      <div id="faql">
        {QUESTIONS.map(({ question, answer }, i) => (
          <Accordion key={question} summary={question} defaultOpen={i === 0}>
            <p>{answer}</p>
          </Accordion>
        ))}
      </div>
    </Section>
  )
}
