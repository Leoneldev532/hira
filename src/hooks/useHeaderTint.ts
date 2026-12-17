import { useEffect, type RefObject } from 'react'

/**
 * Le header regarde quelle zone passe derrière lui :
 * `lt` (texte clair) sur fond clair, `on` (barre encadrée) sur le héros et le pied de page une fois le défilement commencé.
 */
export function useHeaderTint(header: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const bar = header.current
    if (!bar) return
    const darkZones = [document.getElementById('hero'), document.querySelector('footer')].filter(
      (zone): zone is HTMLElement => zone instanceof HTMLElement,
    )

    const tint = () => {
      const y = bar.getBoundingClientRect().top + 29
      const overDark = darkZones.some((zone) => {
        const box = zone.getBoundingClientRect()
        return box.top <= y && box.bottom > y
      })
      bar.classList.toggle('lt', !overDark)
      bar.classList.toggle('on', overDark && scrollY > 8)
    }

    addEventListener('scroll', tint, { passive: true })
    addEventListener('resize', tint)
    tint()
    return () => {
      removeEventListener('scroll', tint)
      removeEventListener('resize', tint)
    }
  }, [header])
}
