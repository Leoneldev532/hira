import { useRef, useState } from 'react'
import { Section } from '../layout/Section'
import { SectionHead } from '../ui/SectionHead'
import { prefersReducedMotion, play } from '../../lib/motion'
import { useOnceVisible } from '../../hooks/useOnceVisible'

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
    <div>
      <i>{initial}</i>
      {name}
      <span ref={status} className={index ? 'st1' : 'st0'}>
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
      <ul className="trio">
        <li>
          <div className="vis" aria-hidden="true">
            <div className="mini">
              {SENDS.map((send, row) => (
                <SendRow key={send.name} {...send} row={row} />
              ))}
            </div>
          </div>
          <div className="tx">
            <h3>Suivez chaque envoi</h3>
            <p>Voyez si votre client a reçu et lu sa confirmation.</p>
          </div>
        </li>
        <li>
          <div className="vis" aria-hidden="true">
            <div className="mini">
              <div className="off">
                <Cross />
                Votre serveur<span className="st0">En panne</span>
              </div>
              <div className="off">
                <svg viewBox="0 0 18 18">
                  <path d="M14.5 9A5.5 5.5 0 1 1 12.7 5M13 2V5.300H9.7" />
                </svg>
                Nouvel essai<span className="st0">10 s</span>
              </div>
              <div>
                <Tick />
                Votre serveur<span className="st1">Prévenu</span>
              </div>
            </div>
          </div>
          <div className="tx">
            <h3>Ne perdez rien</h3>
            <p>Si votre serveur tombe en panne, Hira réessaie jusqu'à quatre fois.</p>
          </div>
        </li>
        <li>
          <div className="vis" aria-hidden="true">
            <div className="mini">
              <div>
                <svg viewBox="0 0 18 18">
                  <circle cx="6" cy="12" r="3.5" />
                  <path d="M8.6 9.4 15 3M12.5 5.5 14.5 7.5" />
                </svg>
                <code>pk_live_••••</code>
              </div>
              <div>
                Boutique Akwa
                <Tick />
              </div>
              <div className="off">
                Boutique Bonapriso
                <Cross />
              </div>
            </div>
          </div>
          <div className="tx">
            <h3>Limitez les accès</h3>
            <p>Une clé API peut être réservée à une seule de vos entreprises.</p>
          </div>
        </li>
      </ul>
    </Section>
  )
}
