/**
 * Socle commun des bulles de message : fond porté par `--bc`, queue découpée au masque.
 * Chaque emplacement (héros, téléphones, boîte de réception) ajoute ses marges, ses angles et
 * la taille de la queue ; le sens « me » inverse la queue à droite.
 */
export const bubbleShell =
  'relative isolate bg-(--bc) [--bc:var(--color-brand)] text-white wrap-anywhere ' +
  "before:absolute before:top-0 before:-z-1 before:bg-(--bc) before:content-[''] " +
  'before:[-webkit-mask:var(--tail)_0_0/100%_100%_no-repeat] before:[mask:var(--tail)_0_0/100%_100%_no-repeat]'

/** Variante de couleur pour les bulles envoyées par « moi » (fond encre). */
export const bubbleMine = '[--bc:var(--color-ink)]'
