import { useEffect, useRef, type RefObject } from 'react'

/** Appelle `callback` une seule fois, la première fois que l'élément est assez visible. */
export function useOnceVisible(ref: RefObject<Element | null>, callback: () => void, threshold = 0.6): void {
  const latest = useRef(callback)
  useEffect(() => {
    latest.current = callback
  })

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry], io) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        latest.current()
      },
      { threshold },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, threshold])
}
