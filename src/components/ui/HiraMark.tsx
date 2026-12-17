/** Définition unique du logo Hira (rond noir, trois branches, point vert), réutilisée par <use>. */
export function HiraSymbol() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <symbol id="hm" viewBox="0 -93 113 113" width="113" height="113" y="-93" overflow="visible">
        <circle cx="56.4" cy="-36.4" r="56.4" fill="var(--d,var(--color-black))" />
        <g fill="var(--a,var(--color-white))" stroke="var(--a,var(--color-white))">
          <path strokeWidth="9" d="M56.4-36.4V-73.6M56.4-36.4 88.6-17.8M56.4-36.4 24.2-17.8" />
          <circle cx="56.4" cy="-73.6" r="9.6" />
          <circle cx="88.6" cy="-17.8" r="9.6" />
          <circle cx="24.2" cy="-17.8" r="9.6" />
        </g>
        <circle cx="56.4" cy="-36.4" r="19" fill="var(--d,var(--color-black))" />
        <circle cx="56.4" cy="-36.4" r="15.8" fill="var(--color-mint)" />
      </symbol>
    </svg>
  )
}

/** Logo Hira rond, utilisé comme avatar dans les téléphones. */
export function HiraAvatar({
  decorative = false,
  className = 'size-[3.2em]',
}: {
  decorative?: boolean
  /** Taille (3,2 em par défaut). */
  className?: string
}) {
  return (
    <svg
      className={`block [--a:var(--color-white)] [--d:var(--color-brand)] ${className}`}
      viewBox="0 0 113 113"
      aria-hidden={decorative ? 'true' : undefined}
    >
      <g transform="translate(0 93)">
        <use href="#hm" />
      </g>
    </svg>
  )
}
