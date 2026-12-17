/**
 * Socle commun des bulles de message : fond porté par `--bc`, queue découpée au masque.
 * Chaque emplacement (héros, téléphones, boîte de réception) ajoute ses marges, ses angles et
 * la taille de la queue ; le sens « me » inverse la queue à droite.
 */
export const bubbleShell =
  'relative isolate bg-(--bc) wrap-anywhere ' +
  "before:absolute before:top-0 before:-z-1 before:bg-(--bc) before:content-[''] " +
  'before:[-webkit-mask:var(--tail)_0_0/100%_100%_no-repeat] before:[mask:var(--tail)_0_0/100%_100%_no-repeat]'

/** Couleurs de fond (variable `--bc`) : vert Hira, encre, ou une teinte précise. */
export const bubbleBrand = '[--bc:var(--color-brand)] text-white'
export const bubbleInk = '[--bc:var(--color-ink)] text-white'
