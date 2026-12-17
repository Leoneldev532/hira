/** Forfaits, prix par devise et tableau comparatif. L'annuel vaut dix mois. */

export type PlanName = 'Relay' | 'Starter' | 'Pro' | 'Volume' | 'Business'

export interface Plan {
  name: PlanName
  pitch: string
  badge: string
}

export const plans: Plan[] = [
  { name: 'Relay', pitch: 'Pour prévenir vos clients, sans numéro à brancher.', badge: '' },
  { name: 'Starter', pitch: 'Pour écrire depuis votre propre numéro.', badge: '' },
  { name: 'Pro', pitch: 'Pour une équipe qui répond et relance.', badge: 'Recommandé' },
  { name: 'Volume', pitch: 'Pour plusieurs numéros et de gros volumes.', badge: '' },
  { name: 'Business', pitch: 'Pour les agences et les groupes.', badge: '' },
]

/** Les trois forfaits mis en avant, avec leurs points forts. */
export const highlights: Record<'Relay' | 'Starter' | 'Pro', string[]> = {
  Relay: ['Numéro partagé Hira', '1 500 messages par mois', 'Commandes et paiements'],
  Starter: ['Votre propre numéro', '2 500 messages par mois', 'Boîte de réception', "Campagnes par l'API"],
  Pro: ['3 numéros', '10 000 messages par mois', '5 membres', 'Campagnes et appels'],
}

const XAF_PRICES = [
  [1990, 3990, 7990, 14990, 23990],
  [2000, 2000, 1800, 1500],
]
const FOREIGN_PRICES = [
  [4.99, 9.99, 29, 59, 99],
  [4, 5, 4, 4],
]

export type Currency = 'XAF' | 'XOF' | 'KES' | 'EUR' | 'USD'

/** Symbole, prix mensuels des cinq forfaits, puis prix du numéro supplémentaire. */
export const currencies: Record<Currency, { symbol: string; prices: number[][] }> = {
  XAF: { symbol: 'F CFA', prices: XAF_PRICES },
  XOF: { symbol: 'F CFA', prices: XAF_PRICES },
  KES: {
    symbol: 'KES',
    prices: [
      [450, 890, 1790, 3290, 5290],
      [450, 450, 400, 350],
    ],
  },
  EUR: { symbol: '€', prices: FOREIGN_PRICES },
  USD: { symbol: '$', prices: FOREIGN_PRICES },
}

/** Messages supplémentaires inclus avec chaque numéro supplémentaire. */
export const extraMessages = [500, 2500, 4000, 5000]

const YES = 'Inclus'
const NO = 'Non inclus'
export const NOT_INCLUDED = NO

/** Lignes du tableau : 0 = ligne des prix, null = ligne du numéro supplémentaire. */
export type ComparisonRow = 0 | null | string[]

export const comparisonRows: ComparisonRow[] = [
  0,
  ['Numéros inclus', 'Partagé', '1', '3', '5', '10'],
  null,
  ['Messages par mois', '1 500', '2 500', '10 000', '25 000', '50 000'],
  ["Membres de l'équipe", '1', '1', '5', '10', '15'],
  ['Médias stockés', '50 Mo', '100 Mo', '1 Go', '2,5 Go', '5 Go'],
  ['Journaux conservés', '7 jours', '7 jours', '30 jours', '60 jours', '90 jours'],
  ['Numéro partagé Hira', YES, NO, NO, NO, NO],
  ['Scénarios, commandes et documents', YES, YES, YES, YES, YES],
  ['Boîte de réception', NO, YES, YES, YES, YES],
  ["Campagnes par l'API", NO, YES, YES, YES, YES],
  ['Campagnes depuis le portail', NO, NO, YES, YES, YES],
  ['Appels WhatsApp', NO, NO, YES, YES, YES],
  ['Plusieurs entreprises', NO, NO, NO, NO, YES],
]
