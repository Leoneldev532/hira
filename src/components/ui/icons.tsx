/** Petites icônes de la page, toutes décoratives (`aria-hidden`). */

export function ArrowRight() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M1.5 8H14M9.5 3.5 14 8 9.5 12.5" />
    </svg>
  )
}

export function CheckSmall() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8.5 6.5 12 13 4.5" />
    </svg>
  )
}

export function CheckMedium() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4.5 10.5 8.5 14.5 15.5 6" />
    </svg>
  )
}

/** Barres du signal, wifi et batterie de la barre d'état d'un téléphone. */
export function StatusBar() {
  return (
    <svg viewBox="0 0 66 13" aria-hidden="true">
      <rect y="8" width="3" height="4.5" rx=".8" />
      <rect x="4.7" y="5.7" width="3" height="6.8" rx=".8" />
      <rect x="9.4" y="3.2" width="3" height="9.3" rx=".8" />
      <rect x="14.1" y=".7" width="3" height="11.8" rx=".8" />
      <path d="M29 2.400c2.5 0 4.8 1 6.5 2.600l1.1-1.200A11 11 0 0 0 29 .8c-2.9 0-5.6 1.1-7.6 3l1.1 1.200A9.4 9.4 0 0 1 29 2.400Zm0 3.700c1.5 0 2.9.6 3.9 1.500L34 6.400a7.3 7.3 0 0 0-10 0l1.1 1.200c1-.9 2.4-1.5 3.9-1.500Zm0 3.600c-.8 0-1.5.3-2 .8l2 2.1 2-2.100c-.5-.5-1.2-.8-2-.8Z" />
      <rect
        x="41.6"
        y="1.1"
        width="20.8"
        height="10.8"
        rx="3.2"
        fill="none"
        stroke="currentColor"
        strokeOpacity=".42"
      />
      <rect x="43.2" y="2.7" width="17.6" height="7.6" rx="1.9" />
      <path d="M63.6 4.600c.9.4 1.4 1.1 1.4 1.900s-.5 1.5-1.4 1.900Z" fillOpacity=".5" />
    </svg>
  )
}
