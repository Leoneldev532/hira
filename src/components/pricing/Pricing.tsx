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
import { ButtonLink } from '../ui/Button'
import { CheckMedium } from '../ui/icons'
import { cx } from '../../lib/cx'

const formatNumber = (n: number) =>
  new Intl.NumberFormat('fr-FR', { minimumFractionDigits: n % 1 ? 2 : 0 }).format(n)

const cell = 'px-4 py-[13px] text-left align-top leading-[22px] font-normal'
const head = cx(cell, 'text-[18px]')

const PERIODS = ['Mensuel', 'Annuel −17 %']

interface SegmentedProps {
  label: string
  /** Classes du groupe et de ses boutons. */
  className?: string
  buttonClassName?: string
  items: string[]
  selected: number
  onSelect: (index: number) => void
  id?: string
}

/** Groupe de boutons à choix unique (bouton pressé = choix actuel). */
function Segmented({ label, items, selected, onSelect, id, className, buttonClassName }: SegmentedProps) {
  return (
    <div className={cx('flex border border-ink-a20', className)} id={id} role="group" aria-label={label}>
      {items.map((item, i) => (
        <button
          key={item}
          className={cx(
            'min-h-11 border-0 bg-white px-3.5 py-1.5 font-mono text-[14px] leading-5 font-normal tracking-[-.154px] text-ink uppercase aria-pressed:bg-ink aria-pressed:text-white',
            'focus-visible:shadow-none focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-brand',
            buttonClassName,
          )}
          aria-pressed={i === selected}
          onClick={() => onSelect(i)}
        >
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
      <div className="mb-10 flex flex-wrap justify-center gap-3">
        <Segmented id="per" label="Période" items={PERIODS} selected={yearly} onSelect={setYearly} />
        <select
          id="cur"
          className="min-h-[46px] appearance-none rounded-none border border-ink-a20 bg-white bg-(image:--chevron) bg-[position:right_14px_center] bg-no-repeat py-1.5 pr-[38px] pl-3.5 font-mono text-[16px] leading-5 tracking-[-.154px] text-ink"
          aria-label="Devise"
          value={currency}
          onChange={(e) => setCurrency(e.target.value as Currency)}
        >
          {Object.keys(currencies).map((code) => (
            <option key={code}>{code}</option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-3 gap-6 max-[940px]:grid-cols-1" id="plans">
        {plans.slice(0, 3).map((plan, i) => (
          <article
            className={cx(
              'row-span-5 grid grid-rows-subgrid gap-0 rounded-xl border p-8 max-[940px]:block max-[760px]:p-6',
              i === 2 ? 'border-green-94 bg-green-94' : 'border-ink-a10 bg-white',
            )}
            key={plan.name}
          >
            <header className="flex items-center justify-between gap-2.5">
              <h3 className="text-[28px] leading-[34px] font-normal tracking-[-.7px]">{plan.name}</h3>
              {plan.badge && (
                <span className="font-mono text-[12px] leading-4 text-brand uppercase">{plan.badge}</span>
              )}
            </header>
            <p className="mt-2 text-[16px] leading-6 tracking-[-.176px] text-ink-a65">{plan.pitch}</p>
            <div className="mt-8">
              <b className="text-[28px] leading-[34px] font-normal tracking-[-.7px] whitespace-nowrap text-brand">
                {money(price[i])}
              </b>{' '}
              <i className="text-[16px] text-ink-a65 not-italic">{period}</i>
            </div>
            <ButtonLink
              variant={plan.badge ? 'dark' : 'light'}
              className="mt-6 w-full"
              href={links.register}
              aria-label={`Essayer ${plan.name} 14 jours`}
            >
              Essayer 14 jours
            </ButtonLink>
            <ul className="mt-8 grid content-start gap-3">
              {highlights[plan.name as keyof typeof highlights].map((text) => (
                <li
                  className="grid grid-cols-[20px_minmax(0,1fr)] gap-3 text-[16px] leading-6 tracking-[-.176px] [&_svg]:mt-0.5 [&_svg]:size-5 [&_svg]:fill-none [&_svg]:stroke-brand [&_svg]:stroke-[1.6] [&_svg]:[stroke-linecap:round] [&_svg]:[stroke-linejoin:round]"
                  key={text}
                >
                  <CheckMedium />
                  <span data-reveal>{text}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <Accordion
        summary="Voir aussi Volume et Business"
        className="mt-10 border-0"
        summaryClassName="min-h-11 items-center justify-center gap-2.5 py-2 text-[18px] leading-[27px] tracking-[-.198px] after:size-[9px] after:flex-none after:border-r-[1.6px] after:border-b-[1.6px] after:border-ink after:transition-transform after:duration-[600ms] after:ease-[cubic-bezier(.3,.5,.1,1)] after:[transform:translateY(-2px)_rotate(45deg)] after:content-[''] group-open/acc:after:[transform:translateY(3px)_rotate(225deg)]"
      >
        <Segmented
          id="pk"
          className="my-4 hidden flex-wrap max-[760px]:flex"
          buttonClassName="max-[760px]:flex-auto max-[760px]:px-2 max-[760px]:text-[13px]"
          label="Forfait affiché"
          items={plans.map((p) => p.name)}
          selected={selected}
          onSelect={setSelected}
        />
        <div id="tbl">
          <table className="mt-6 w-full table-fixed border-separate border-spacing-0 text-[16px] max-[760px]:table-auto [&_tbody_tr:nth-child(odd)>*]:bg-neutral-97 [&_tbody_tr>:first-child]:rounded-l-lg [&_tbody_tr>:last-child]:rounded-r-lg">
            <caption className="sr-only">Ce que comprend chaque forfait</caption>
            <thead>
              <tr>
                <th scope="col" className={head}>
                  Forfait
                </th>
                {plans.map((plan, i) => (
                  <th
                    key={plan.name}
                    scope="col"
                    className={cx(head, i !== selected && 'max-[760px]:hidden')}
                  >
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
                    <th scope="row" className={cx(cell, 'w-1/4 text-ink-a65 max-[760px]:w-[55%]')}>
                      {cells[0]}
                    </th>
                    {cells.slice(1).map((value, i) => (
                      <td
                        key={i}
                        className={cx(
                          cell,
                          i !== selected && 'max-[760px]:hidden',
                          value === NOT_INCLUDED && 'text-ink-a55',
                        )}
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
      <p className="mx-auto mt-2 max-w-none text-center text-[16px] leading-6 text-ink-a65">
        Un volume plus grand ?{' '}
        <a
          className="inline-block py-2.5 text-brand underline decoration-1 underline-offset-4 hover:text-ink"
          href={links.contact}
        >
          Parlez à l'équipe
        </a>
      </p>
    </Section>
  )
}
