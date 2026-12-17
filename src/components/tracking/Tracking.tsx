import { useRef, useState } from 'react'
import { cx } from '../../lib/cx'
import { Section } from '../layout/Section'
import { SectionHead } from '../ui/SectionHead'
import { prefersReducedMotion, play } from '../../lib/motion'
import { useOnceVisible } from '../../hooks/useOnceVisible'

const icon =
  '[&_svg]:size-[18px] [&_svg]:fill-none [&_svg]:stroke-[1.8] [&_svg]:[stroke-linecap:round] [&_svg]:[stroke-linejoin:round]'

/** Ligne d'une carte d'aperçu ; `off` : ligne grisée (échec, refus). */
const rowClass = (off = false) =>
  cx(
    'flex min-h-[46px] items-center gap-2.5 rounded-lg bg-neutral-97 px-3 text-[15px] [&>:last-child]:ml-auto',
    icon,
    off ? 'text-ink-a60 [&_svg]:stroke-neutral-56' : '[&_svg]:stroke-brand',
  )

const pending = 'text-[14px] text-ink-a60'
const done = 'text-[14px] text-brand'

const card = 'overflow-hidden rounded-xl border border-ink-a10 bg-white'
const visual = 'flex h-[272px] items-center justify-center bg-sage-96-2 p-6'
const mini =
  'grid w-full max-w-[292px] gap-2 rounded-xl bg-white p-3 shadow-[0_14px_32px_-10px_var(--color-green-11-a20)]'

const STATUSES = ['Envoyé', 'Distribué', 'Lu']

const SENDS = [
  { initial: 'A', name: 'Awa', final: 2 },
  { initial: 'P', name: 'Paul', final: 1 },
  { initial: 'M', name: 'Mariam', final: 0 },
]

/** Un envoi dont le statut avance d'état en état quand la carte devient visible. */
function SendRow({ initial, name, final, row }: (typeof SENDS)[number] & { row: number }) {
  const status = useRef<HTMLSpanElement>(null)
  const quiet = prefersReducedMotion()
  const [index, setIndex] = useState(quiet ? final : 0)

  useOnceVisible(status, () => {
    for (let i = 1; i <= final; i++) {
      setTimeout(
        () => {
          setIndex(i)
          play(status.current, [{ opacity: 0 }, { opacity: 1 }], { duration: 260 })
        },
        500 + i * 800 + row * 350,
      )
    }
  })

  return (
    <div className={rowClass()}>
      <i className="grid size-[26px] place-items-center rounded-full not-italic bg-green-89 font-sans text-[13px] leading-none font-medium text-brand">
        {initial}
      </i>
      {name}
      <span ref={status} className={index ? done : pending}>
        {STATUSES[index]}
      </span>
    </div>
  )
}

const Cross = () => (
  <svg viewBox="0 0 18 18">
    <path d="M5 5 13 13M13 5 5 13" />
  </svg>
)
const Tick = () => (
  <svg viewBox="0 0 18 18">
    <path d="M4 9.5 7.5 13 14 5.5" />
  </svg>
)

/** Trois cartes : suivi des envois, nouvelles tentatives, clés API limitées. */
export function Tracking() {
  return (
    <Section id="suivi" junction>
      <SectionHead
        title="Gardez la main"
        accent="sur chaque message"
        lead="Vous savez ce qui est parti, ce qui est arrivé et qui peut envoyer."
      />
      <ul className="grid grid-cols-3 gap-6 max-[940px]:grid-cols-1">
        <li className={card}>
          <div className={visual} aria-hidden="true">
            <div className={mini}>
              {SENDS.map((send, row) => (
                <SendRow key={send.name} {...send} row={row} />
              ))}
            </div>
          </div>
          <div className="px-6 pt-6 pb-7">
            <h3 className="text-[18px] leading-[27px] font-normal tracking-[-.198px]">Suivez chaque envoi</h3>
            <p className="mt-2 text-[16px] leading-6 tracking-[-.176px] text-ink-a60">
              Voyez si votre client a reçu et lu sa confirmation.
            </p>
          </div>
        </li>
        <li className={card}>
          <div className={visual} aria-hidden="true">
            <div className={mini}>
              <div className={rowClass(true)}>
                <Cross />
                Votre serveur<span className={pending}>En panne</span>
              </div>
              <div className={rowClass(true)}>
                <svg viewBox="0 0 18 18">
                  <path d="M14.5 9A5.5 5.5 0 1 1 12.7 5M13 2V5.300H9.7" />
                </svg>
                Nouvel essai<span className={pending}>10 s</span>
              </div>
              <div className={rowClass()}>
                <Tick />
                Votre serveur<span className={done}>Prévenu</span>
              </div>
            </div>
          </div>
          <div className="px-6 pt-6 pb-7">
            <h3 className="text-[18px] leading-[27px] font-normal tracking-[-.198px]">Ne perdez rien</h3>
            <p className="mt-2 text-[16px] leading-6 tracking-[-.176px] text-ink-a60">
              Si votre serveur tombe en panne, Hira réessaie jusqu'à quatre fois.
            </p>
          </div>
        </li>
        <li className={card}>
          <div className={visual} aria-hidden="true">
            <div className={mini}>
              <div className={rowClass()}>
                <svg viewBox="0 0 18 18">
                  <circle cx="6" cy="12" r="3.5" />
                  <path d="M8.6 9.4 15 3M12.5 5.5 14.5 7.5" />
                </svg>
                <code className="font-mono text-[14px] font-normal">pk_live_••••</code>
              </div>
              <div className={rowClass()}>
                Boutique Akwa
                <Tick />
              </div>
              <div className={rowClass(true)}>
                Boutique Bonapriso
                <Cross />
              </div>
            </div>
          </div>
          <div className="px-6 pt-6 pb-7">
            <h3 className="text-[18px] leading-[27px] font-normal tracking-[-.198px]">Limitez les accès</h3>
            <p className="mt-2 text-[16px] leading-6 tracking-[-.176px] text-ink-a60">
              Une clé API peut être réservée à une seule de vos entreprises.
            </p>
          </div>
        </li>
      </ul>
    </Section>
  )
}
