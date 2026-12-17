export interface SignUpValues {
  company: string
  name: string
  email: string
  whatsapp: string
  password: string
}

export interface SignInValues {
  email: string
  password: string
}

/** Erreur renvoyée tant que les formulaires ne sont pas reliés au service en ligne. */
export class NotConnectedError extends Error {}

/**
 * Point de branchement de l'inscription : remplacez le corps par l'appel à votre API.
 * Tant qu'il lève NotConnectedError, la page l'indique à l'écran et n'envoie rien.
 */
export async function submitSignUp(values: SignUpValues): Promise<void> {
  void values
  throw new NotConnectedError()
}

/** Point de branchement de la connexion (voir `submitSignUp`). */
export async function submitSignIn(values: SignInValues): Promise<void> {
  void values
  throw new NotConnectedError()
}

export const MIN_PASSWORD = 12

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())

/** WhatsApp facultatif : de 8 à 15 chiffres, avec un + au début et des espaces permis. */
export const isPhone = (value: string) => /^\+?\d{8,15}$/.test(value.replace(/[\s.-]/g, ''))
