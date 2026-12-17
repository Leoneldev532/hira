export interface Conversation {
  person: string
  lastMessage: string
  reply: string
}

/** Boîte de réception de l'équipe : le client écrit, l'entreprise a déjà envoyé sa réponse. */
export const conversations: Conversation[] = [
  { person: 'Awa N.', lastMessage: 'Merci, à quelle heure ?', reply: 'Votre commande #3012 est confirmée.' },
  {
    person: 'Paul E.',
    lastMessage: 'Je prends le menu du samedi !',
    reply: 'Le menu du week-end est disponible.',
  },
  { person: 'Mariam D.', lastMessage: 'Je peux passer à 8 h ?', reply: 'Votre reçu #20418 est prêt.' },
]
