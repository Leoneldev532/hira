import { useRef, useState } from 'react'
import { confirmationText, resolveValues } from '../../data/request'
import { Section } from '../layout/Section'
import { CodeBox, CopyButton } from './CodeBox'
import { DeliveryStage } from './DeliveryStage'
import { useDeliverySimulation } from './useDeliverySimulation'

const UserIcon = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <circle cx="10" cy="6.5" r="3.5" />
    <path d="M3 17.500C3 13.5 6 12 10 12S17 13.5 17 17.5" />
  </svg>
)

const BoxIcon = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M3 6.500H17V17H3ZM3 6.5 5.5 3H14.500L17 6.500M10 3V10" />
  </svg>
)

/** Une requête d'exemple modifiable, son code, et la simulation de l'envoi sur un téléphone. */
export function Developers() {
  const [name, setName] = useState('Awa')
  const [reference, setReference] = useState('3012')
  const [language, setLanguage] = useState(0)
  const values = resolveValues(name, reference)

  const stage = useRef<HTMLDivElement>(null)
  const phone = useRef<HTMLDivElement>(null)
  const status = useRef<HTMLDivElement>(null)
  const bars = useRef<HTMLOListElement>(null)
  const bubble = useRef<HTMLDivElement>(null)
  const { state, run, detailFor } = useDeliverySimulation({
    stage,
    phone,
    status,
    bars,
    bubble,
  })
  const current = detailFor[Math.max(state.step, 0)]

  return (
    <Section id="developpeurs" junction>
      <div className="duo">
        <form
          className="txtc"
          id="req"
          onSubmit={(e) => {
            e.preventDefault()
            run()
          }}
        >
          <h2 className="one">
            Une seule requête <span>suffit</span>
          </h2>
          <p className="lead">Changez le prénom, lancez la simulation et regardez le message arriver.</p>
          <div className="flds">
            <label className="fld">
              <UserIcon />
              <span>Prénom du client</span>
              <input
                id="who"
                value={name}
                maxLength={20}
                autoComplete="off"
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label className="fld">
              <BoxIcon />
              <span>Numéro de commande</span>
              <input
                id="ref"
                value={reference}
                maxLength={12}
                autoComplete="off"
                onChange={(e) => setReference(e.target.value)}
              />
            </label>
          </div>
          <CodeBox values={values} language={language} onLanguageChange={setLanguage} />
          <div className="run">
            <button className="snd" id="go" disabled={state.running}>
              {state.replay ? "Relancer l'envoi" : "Simuler l'envoi"}
            </button>
            <CopyButton key={`${language}|${values.name}|${values.ref}`} />
          </div>
        </form>
        <DeliveryStage
          ref={stage}
          state={state}
          title={current.title}
          detail={current.detail(values.name)}
          message={confirmationText(values)}
          refs={{ phone, status, bars, bubble }}
        />
      </div>
    </Section>
  )
}
