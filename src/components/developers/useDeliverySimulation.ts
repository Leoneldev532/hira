import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { flushSync } from 'react-dom'
import { clockTime, longDay, play, prefersReducedMotion, wait } from '../../lib/motion'

export interface DeliveryStep {
  title: string
  detail: (name: string) => string
}

/** Les quatre états du suivi : créé, envoyé, distribué, lu. */
export const STEP_LABELS = ['Créé', 'Envoyé', 'Distribué', 'Lu']
/** Durée (en secondes) du remplissage de la barre de chaque étape. */
const BAR_SECONDS = [1, 1, 2.4, 0.5]

const STEPS: DeliveryStep[] = [
  { title: 'Requête reçue', detail: () => 'Hira prépare le message.' },
  { title: 'Message envoyé', detail: () => 'WhatsApp a pris le relais.' },
  { title: 'Message distribué', detail: (name) => `Le téléphone de ${name} vibre.` },
  { title: 'Message lu', detail: (name) => `${name} a ouvert la confirmation.` },
]

export interface DeliveryState {
  step: number
  /** Écran verrouillé affiché. */
  locked: boolean
  /** Le téléphone vibre (notification reçue). */
  notified: boolean
  /** Les barres repartent de zéro sans transition. */
  reset: boolean
  /** Le téléphone n'est pas encore entré à l'écran. */
  waiting: boolean
  running: boolean
  replay: boolean
  clock: string
  day: string
}

interface Options {
  stage: RefObject<HTMLDivElement | null>
  phone: RefObject<HTMLDivElement | null>
  status: RefObject<HTMLDivElement | null>
  bars: RefObject<HTMLOListElement | null>
  bubble: RefObject<HTMLDivElement | null>
}

/**
 * Simulation d'envoi : écran verrouillé, notification, puis conversation.
 * Se lance seule quand le téléphone devient visible, puis à la demande.
 */
export function useDeliverySimulation({ stage, phone, status, bars, bubble }: Options) {
  const quiet = prefersReducedMotion()
  const [state, setState] = useState<DeliveryState>(() => ({
    step: quiet ? 3 : -1,
    locked: !quiet,
    notified: false,
    reset: !quiet,
    waiting: !quiet,
    running: false,
    replay: false,
    clock: '14:24',
    day: 'mercredi 16 décembre',
  }))
  const running = useRef(false)
  const alive = useRef(true)

  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])

  const patch = (changes: Partial<DeliveryState>) => alive.current && setState((s) => ({ ...s, ...changes }))

  const run = useCallback(async () => {
    if (running.current) return
    running.current = true
    patch({ running: true })

    const mark = (step: number) => {
      bars.current?.children[step]?.setAttribute('style', `--t:${BAR_SECONDS[step]}s`)
      patch({ step })
    }

    // Les barres repartent de zéro sans transition, puis la première se remplit.
    flushSync(() =>
      patch({
        clock: clockTime(),
        day: longDay(),
        notified: false,
        locked: true,
        reset: true,
        step: -1,
      }),
    )
    void bars.current?.offsetWidth
    flushSync(() => patch({ reset: false }))
    mark(0)
    await wait(1000)
    mark(1)
    await wait(1000)
    patch({ notified: true })
    mark(2)
    await wait(2000)
    patch({ locked: false })
    play(
      bubble.current,
      [
        { transform: 'scale(.6)', opacity: 0 },
        { transform: 'scale(1)', opacity: 1 },
      ],
      { duration: 380, delay: 220, fill: 'backwards', easing: 'cubic-bezier(.2,1.3,.5,1)' },
    )
    await wait(600)
    patch({ notified: false })
    mark(3)
    patch({ running: false, replay: true })
    running.current = false
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Entrée du téléphone et du suivi, puis première simulation.
  useEffect(() => {
    const element = stage.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry], io) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        if (!quiet) {
          patch({ waiting: false })
          const height = element.clientHeight
          const options: KeyframeAnimationOptions = {
            duration: 1250,
            easing: 'cubic-bezier(.16,.84,.28,1)',
            fill: 'backwards',
          }
          const rise = [{ transform: `translateY(${height * 0.8}px)` }, { transform: 'none' }]
          phone.current?.animate(rise, options)
          status.current?.animate(rise, { ...options, duration: 1100 })
        }
        patch({ clock: clockTime() })
        setTimeout(() => alive.current && run(), quiet ? 0 : 300)
      },
      { threshold: 0.28 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [stage, phone, status, quiet, run])

  return { state, run, current: STEPS[Math.max(state.step, 0)], detailFor: STEPS }
}
