import { useRef, useState } from 'react'
import { confirmationText, resolveValues } from '../../data/request'
import { Section } from '../layout/Section'
import { Button } from '../ui/Button'
import { h2Class, leadClass } from '../ui/SectionHead'
import { CodeBox, CopyButton } from './CodeBox'
import { DeliveryStage } from './DeliveryStage'
import { useDeliverySimulation } from './useDeliverySimulation'

const fieldIcon = 'size-5 fill-none stroke-brand stroke-[1.6] [stroke-linecap:round] [stroke-linejoin:round]'

const field =
  'grid min-h-[52px] grid-cols-[22px_minmax(0,1fr)_minmax(0,150px)] items-center gap-3.5 rounded-md bg-neutral-97 py-1 pr-1.5 pl-4 text-[16px] text-sage-23 max-[420px]:grid-cols-[20px_minmax(0,1fr)_minmax(0,112px)] max-[420px]:gap-2.5 max-[420px]:pl-3'

const input =
  'min-h-11 w-full rounded-[5px] border border-sage-90 bg-white px-3 py-1.5 text-[16px] text-black'

const UserIcon = () => (
  <svg className={fieldIcon} viewBox="0 0 20 20" aria-hidden="true">
    <circle cx="10" cy="6.5" r="3.5" />
    <path d="M3 17.500C3 13.5 6 12 10 12S17 13.5 17 17.5" />
  </svg>
)

const BoxIcon = () => (
  <svg className={fieldIcon} viewBox="0 0 20 20" aria-hidden="true">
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
      <div className="grid grid-cols-2 overflow-hidden rounded-[14px] border border-sage-90 bg-white max-[940px]:grid-cols-1">
        <form
          className="flex flex-col p-[clamp(22px,3.4vw,52px)]"
          id="req"
          onSubmit={(e) => {
            e.preventDefault()
            run()
          }}
        >
          <h2 className={h2Class}>
            Une seule requête <span className="text-brand">suffit</span>
          </h2>
          <p className={leadClass.replace(' max-[767px]:mt-4', '')}>
            Changez le prénom, lancez la simulation et regardez le message arriver.
          </p>
          <div className="mt-8 grid gap-2">
            <label className={field}>
              <UserIcon />
              <span>Prénom du client</span>
              <input
                id="who"
                className={input}
                value={name}
                maxLength={20}
                autoComplete="off"
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label className={field}>
              <BoxIcon />
              <span>Numéro de commande</span>
              <input
                id="ref"
                className={input}
                value={reference}
                maxLength={12}
                autoComplete="off"
                onChange={(e) => setReference(e.target.value)}
              />
            </label>
          </div>
          <CodeBox values={values} language={language} onLanguageChange={setLanguage} />
          <div className="mt-4 flex flex-wrap gap-2.5">
            <Button variant="send" id="go" disabled={state.running}>
              {state.replay ? "Relancer l'envoi" : "Simuler l'envoi"}
            </Button>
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
