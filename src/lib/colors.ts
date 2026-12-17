/** Lecture des couleurs de la palette (styles/tokens.css) depuis le code. */

/** Valeur brute d'une variable CSS de la palette, par exemple `token('signal-lit')` → `#5ff0cd`. */
export const token = (name: string): string =>
  getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`).trim()

/** Couleur #rrggbb de la palette, en composantes [r, g, b] (pour dessiner dans un canvas). */
export const tokenRgb = (name: string): [number, number, number] => {
  const hex = token(name).replace('#', '')
  return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number]
}
