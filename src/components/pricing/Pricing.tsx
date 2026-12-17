import { useState } from 'react'
import {
  comparisonRows,
  currencies,
  extraMessages,
  highlights,
  NOT_INCLUDED,
  plans,
  type Currency,
} from '../../data/pricing'
import { links } from '../../data/links'
import { Section } from '../layout/Section'
import { SectionHead } from '../ui/SectionHead'
import { Accordion } from '../ui/Accordion'
import { CheckMedium } from '../ui/icons'

const formatNumber = (n: number) =>
  new Intl.NumberFormat('fr-FR', { minimumFractionDigits: n % 1 ? 2 : 0 }).format(n)

const PERIODS = ['Mensuel', 'Annuel −17 %']

interface SegmentedProps {
  label: string
  items: string[]
  selected: number
  onSelect: (index: number) => void
  id?: string
}

/** Groupe de boutons à choix unique (bouton pressé = choix actuel). */
function Segmented({ label, items, selected, onSelect, id }: SegmentedProps) {
  return (
    <div className="seg" id={id} role="group" aria-label={label}>
      {items.map((item, i) => (
        <button key={item} aria-pressed={i === selected} onClick={() => onSelect(i)}>
          {item}
        </button>
      ))}
    </div>
  )
}

/** Forfaits et tarifs : période et devise au choix, tableau comparatif dans un accordéon. */
export function Pricing() {
  const [currency, setCurrency] = useState<Currency>('XAF')
  const [yearly, setYearly] = useState(0)
  const [selected, setSelected] = useState(3)

  const { symbol, prices } = currencies[currency]
  const money = (n: number) => `${formatNumber(n)} ${symbol}`
  const price = prices[0].map((p) => (yearly ? Math.round(p * 1000) / 100 : p))
  const period = yearly ? 'par an' : 'par mois'
  const extra = [
    'Numéro supplémentaire',
    'Non applicable',
    ...prices[1].map((p, i) => `${money(p)} par mois, +${formatNumber(extraMessages[i])} messages`),
  ]

  return (
    <Section id="tarifs" junction>
      <SectionHead
        spacing="mb-8"
        title="Un abonnement,"
        accent="selon votre volume"
        lead="14 jours d'essai au niveau Pro, avec 5 000 messages et sans carte."
      />
      <div className="opts">
        <Segmented id="per" label="Période" items={PERIODS} selected={yearly} onSelect={setYearly} />
        <select
          id="cur"
          aria-label="Devise"
          value={currency}
          onChange={(e) => setCurrency(e.target.value as Currency)}
        >
          {Object.keys(currencies).map((code) => (
            <option key={code}>{code}</option>
          ))}
        </select>
      </div>
      <div className="plans" id="plans">
        {plans.slice(0, 3).map((plan, i) => (
          <article className="pl" key={plan.name}>
            <header>
              <h3>{plan.name}</h3>
              {plan.badge && <span className="tag">{plan.badge}</span>}
            </header>
            <p>{plan.pitch}</p>
            <div className="pr">
              <b>{money(price[i])}</b> <i>{period}</i>
            </div>
            <a
              className={plan.badge ? 'btn' : 'btn l'}
              href={links.register}
              aria-label={`Essayer ${plan.name} 14 jours`}
            >
              Essayer 14 jours
            </a>
            <ul>
              {highlights[plan.name as keyof typeof highlights].map((text) => (
                <li key={text}>
                  <CheckMedium />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <Accordion summary="Voir aussi Volume et Business">
        <Segmented
          id="pk"
          label="Forfait affiché"
          items={plans.map((p) => p.name)}
          selected={selected}
          onSelect={setSelected}
        />
        <div id="tbl">
          <table>
            <caption>Ce que comprend chaque forfait</caption>
            <thead>
              <tr>
                <th scope="col">Forfait</th>
                {plans.map((plan, i) => (
                  <th key={plan.name} scope="col" className={i === selected ? 's' : undefined}>
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row, r) => {
                const cells = row === 0 ? [`Prix ${period}`, ...price.map(money)] : row || extra
                return (
                  <tr key={r}>
                    <th scope="row">{cells[0]}</th>
                    {cells.slice(1).map((value, i) => (
                      <td
                        key={i}
                        className={
                          `${i === selected ? 's ' : ''}${value === NOT_INCLUDED ? 'no' : ''}` || undefined
                        }
                      >
                        {value}
                      </td>
                    ))}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Accordion>
      <p className="eqp">
        Un volume plus grand ? <a href={links.contact}>Parlez à l'équipe</a>
      </p>
    </Section>
  )
}
