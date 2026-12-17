/** Petits utilitaires de mouvement, partagés par les animations de la page. */

export const prefersReducedMotion = (): boolean => matchMedia('(prefers-reduced-motion:reduce)').matches

export const clamp = (value: number, min = 0, max = 1): number => Math.max(min, Math.min(max, value))

export const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms))

/** Lance une animation Web Animations, sauf si le visiteur préfère moins de mouvement. */
export const play = (
  element: Element | null,
  keyframes: Keyframe[],
  options: KeyframeAnimationOptions,
): Animation | undefined => {
  if (!element || prefersReducedMotion()) return undefined
  return element.animate(keyframes, options)
}

/** Heure locale au format 14:24. */
export const clockTime = (): string => new Date().toTimeString().slice(0, 5)

/** Date du jour, en toutes lettres : « mercredi 16 décembre ». */
export const longDay = (): string =>
  new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })
