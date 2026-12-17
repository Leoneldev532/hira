import { useState } from 'react'
import { conversations } from '../../data/conversations'
import { Section } from '../layout/Section'
import { SectionHead } from '../ui/SectionHead'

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
      <div className="show">
        <div className="app" id="app">
          <div className="inbox">
            <div className="ppl">
              {conversations.map((c, i) => (
                <button key={c.person} aria-pressed={i === current} onClick={() => setCurrent(i)}>
                  <b>{c.person}</b>
                  <span>{c.lastMessage}</span>
                </button>
              ))}
            </div>
            <div className="th">
              <div className="b me">{conversation.reply}</div>
              <div className="b">{conversation.lastMessage}</div>
              <button
                className="act"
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
