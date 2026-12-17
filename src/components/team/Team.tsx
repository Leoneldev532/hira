import { useState } from 'react'
import { conversations } from '../../data/conversations'
import { Section } from '../layout/Section'
import { bubbleBrand, bubbleShell } from '../ui/Bubble'
import { SectionHead } from '../ui/SectionHead'
import { cx } from '../../lib/cx'

const ellipsis = 'block overflow-hidden text-ellipsis whitespace-nowrap'

/** Taille commune des deux bulles : largeur, marges intérieures, texte, queue. */
const bubble = 'max-w-[340px] px-3 pt-2 pb-[9px] text-[16px] leading-[22px] before:h-[13px] before:w-[9px]'

/** Boîte de réception du portail : on choisit une conversation puis on la prend en charge. */
export function Team() {
  const [current, setCurrent] = useState(0)
  const [taken, setTaken] = useState<Set<number>>(() => new Set())
  const conversation = conversations[current]
  const isTaken = taken.has(current)

  return (
    <Section id="equipe" junction>
      <SectionHead
        title="Votre équipe répond,"
        accent="sans coder"
        lead="Avec votre numéro, toutes les conversations arrivent au même endroit."
      />
      <div className="rounded-xl bg-(image:--mesh) bg-cover bg-center p-[clamp(14px,5vw,64px)]">
        <div
          className="overflow-hidden rounded-xl bg-white shadow-[0_28px_60px_-20px_var(--color-green-11-a35)]"
          id="app"
          data-static
        >
          <div className="grid min-h-[380px] grid-cols-[minmax(0,1fr)_minmax(0,2fr)] max-[700px]:grid-cols-1">
            <div className="flex flex-col gap-1.5 bg-sage-97 p-4">
              {conversations.map((c, i) => (
                <button
                  key={c.person}
                  className="block w-full rounded-lg border-0 bg-transparent px-3.5 py-3 text-left text-[16px] leading-[22px] hover:bg-sage-94 aria-pressed:bg-brand-tint"
                  aria-pressed={i === current}
                  onClick={() => setCurrent(i)}
                >
                  <b className={cx(ellipsis, 'font-medium')}>{c.person}</b>
                  <span className={cx(ellipsis, 'text-[15px] text-ink-a60')}>{c.lastMessage}</span>
                </button>
              ))}
            </div>
            <div className="flex flex-col gap-[18px] p-7 max-[700px]:min-h-[230px] max-[700px]:p-5">
              <div
                className={cx(
                  bubbleShell,
                  bubbleBrand,
                  bubble,
                  'mr-2 self-end rounded-[8px_0_8px_8px] before:right-[-8px] before:left-auto before:-scale-x-100',
                )}
              >
                {conversation.reply}
              </div>
              <div
                className={cx(
                  bubbleShell,
                  '[--bc:var(--color-sage-94)] text-ink',
                  bubble,
                  'ml-2 self-start rounded-[0_8px_8px_8px] before:-left-2',
                )}
              >
                {conversation.lastMessage}
              </div>
              <button
                className="mt-auto min-h-10 self-start rounded-lg border border-ink-a20 bg-white px-3.5 font-sans text-[14px] leading-[21px] font-normal tracking-[-.154px] text-ink normal-case hover:bg-neutral-96 disabled:cursor-default disabled:border-brand-tint disabled:bg-brand-tint disabled:text-brand"
                disabled={isTaken}
                onClick={() => setTaken((set) => new Set(set).add(current))}
              >
                {isTaken ? 'Pris en charge par vous' : 'Prendre en charge'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
