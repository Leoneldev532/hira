/** La requête d'exemple et ses deux versions de code (cURL, JavaScript). */

export const API_URL = 'https://hira.localtechstudio.com/api/v1/relay/messages'

export interface RequestValues {
  name: string
  ref: string
}

/** Valeurs saisies, avec les exemples par défaut si un champ est vide. */
export const resolveValues = (name: string, ref: string): RequestValues => ({
  name: name.trim() || 'Awa',
  ref: ref.trim() || '3012',
})

const payload = ({ name, ref }: RequestValues) => ({
  scenario: 'order_confirmed',
  to: '+237690123456',
  customer_name: name,
  order_reference: ref,
})

export interface Snippet {
  label: string
  code: (values: RequestValues) => string
}

export const snippets: Snippet[] = [
  {
    label: 'cURL',
    code: (v) => `curl -X POST \\
  ${API_URL} \\
  -H "Authorization: Bearer pk_live_xxxxxxxx" \\
  -H "Content-Type: application/json" \\
  -d '${JSON.stringify(payload(v), null, 2).replace(/'/g, "'\\''").replace(/\n/g, '\n  ')}'`,
  },
  {
    label: 'JavaScript',
    code: (v) => `await fetch('${API_URL}', {
  method: 'POST',
  headers: {
    Authorization: 'Bearer pk_live_xxxxxxxx',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(${JSON.stringify(payload(v), null, 2).replace(/\n/g, '\n  ')}),
});`,
  },
]

/** Message de confirmation affiché dans les téléphones. */
export const confirmationText = ({ name, ref }: RequestValues): string =>
  `Bonjour ${name}, votre commande #${ref} est confirmée.`
