import { useRef, useState } from 'react'
import { Section } from '../layout/Section'
import { SectionHead } from '../ui/SectionHead'
import { HiraAvatar } from '../ui/HiraMark'
import { StatusBar } from '../ui/icons'
import { clamp, prefersReducedMotion } from '../../lib/motion'
import { useOnceVisible } from '../../hooks/useOnceVisible'
import { useBubbleSequence } from './useBubbleSequence'

const NBSP = '\u00a0'

/** Prix qui défile jusqu'au montant, une seule fois, quand il devient visible. */
function CountUp({ value }: { value: number }) {
  const element = useRef<HTMLElement>(null)
  const final = value.toLocaleString('fr-FR').replace(/\s/g, NBSP)
  const [text, setText] = useState(final)

  useOnceVisible(element, () => {
    const b = element.current
    if (!b || prefersReducedMotion()) return
    b.style.width = `${b.offsetWidth}px`
    b.style.textAlign = 'right'
    const start = performance.now()
    const tick = (now: number) => {
      const u = clamp((now - start) / 1100)
      const v = Math.round((value * (1 - (1 - u) ** 4)) / 10) * 10
      setText(u < 1 ? v.toLocaleString('fr-FR').replace(/\s/g, NBSP) : final)
      if (u < 1) requestAnimationFrame(tick)
      else b.style.cssText = ''
    }
    requestAnimationFrame(tick)
  })

  return <b ref={element}>{text}</b>
}

interface Bubble {
  text: string
  time: string
  className?: string
  row?: string
}

const Words = ({ text }: { text: string }) => (
  <>
    {text.split(/( )/).map((part, i) =>
      part === ' ' ? (
        <span key={i}> </span>
      ) : (
        <span key={i} className="w2">
          {part}
        </span>
      ),
    )}
  </>
)

const DoubleTick = () => (
  <svg viewBox="0 0 16 10">
    <path d="M1 5.5 4 8.5 10 1.5M7.5 8 8 8.5 14.5 1.5" />
  </svg>
)

function ChatBubble({ text, time, className }: Bubble) {
  return (
    <div className={className ? `b ${className}` : 'b'} data-h={time}>
      <span className="tx2">
        <Words text={text} />
        <span className="sp" />
      </span>
      <span className="hr">
        {time}
        {className === 'me' && <DoubleTick />}
      </span>
    </div>
  )
}

interface PhoneProps {
  variant: 'ta' | 'tb'
  header: React.ReactNode
  bubbles: Bubble[]
}

/** Téléphone avec sa conversation animée. */
function Phone({ variant, header, bubbles }: PhoneProps) {
  const crop = useRef<HTMLDivElement>(null)
  useBubbleSequence(crop)
  return (
    <div className="crop" aria-hidden="true" ref={crop}>
      <div className={`tel ${variant}`}>
        {variant === 'ta' ? (
          <>
            <i />
            <i />
            <i />
            <i />
          </>
        ) : (
          <>
            <i />
            <i />
          </>
        )}
        <div className="fm">
          <div className="scn">
            <div className="sbar">
              <span>14:24</span>
              <StatusBar />
            </div>
            <div className="top2">{header}</div>
            <div className="msgs">
              {bubbles.map((bubble) => (
                <div key={bubble.text} className={bubble.row ? `rw ${bubble.row}` : 'rw'}>
                  <ChatBubble {...bubble} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/** Deux usages : le numéro partagé Hira, ou votre propre numéro WhatsApp. */
export function Usages() {
  return (
    <Section id="usages" junction>
      <SectionHead
        title="Notre numéro,"
        accent="ou le vôtre"
        lead="Commencez sans rien installer. Branchez votre ligne le jour où vous en avez besoin."
      />
      <div className="duo2">
        <article>
          <h3>Le numéro partagé Hira</h3>
          <p>Vos clients sont prévenus à chaque commande et à chaque paiement.</p>
          <p className="px">
            Dès <CountUp value={1990} />
            {` F${NBSP}CFA par${NBSP}mois`}
          </p>
          <Phone
            variant="ta"
            header={
              <>
                <svg className="bk" viewBox="0 0 10 18">
                  <path d="M8 2 2 9 8 16" />
                </svg>
                <HiraAvatar />
                <span>
                  Hira<small>Numéro partagé</small>
                </span>
              </>
            }
            bubbles={[
              { text: 'Bonjour Awa, votre commande #3012 est confirmée.', time: '14:24' },
              { text: 'Elle part en livraison.', time: '14:52', className: 'nx', row: 'nxt' },
            ]}
          />
        </article>
        <article>
          <h3>Votre numéro WhatsApp</h3>
          <p>Vous écrivez au nom de votre marque, et vos clients peuvent vous répondre.</p>
          <p className="px">
            Dès <CountUp value={3990} />
            {` F${NBSP}CFA par${NBSP}mois`}
          </p>
          <Phone
            variant="tb"
            header={
              <>
                <svg className="bk" viewBox="0 0 18 18">
                  <path d="M16 9H2.500M8 3 2 9 8 15" />
                </svg>
                <u>J</u>
                <span>
                  Jomo Kitchen<small>Votre marque</small>
                </span>
              </>
            }
            bubbles={[
              { text: 'Bonjour Awa, votre commande #3012 est confirmée.', time: '14:24' },
              { text: 'Merci, à quelle heure ?', time: '14:25', className: 'me', row: 'rt' },
              { text: 'Vers 19 h, devant chez vous.', time: '14:26' },
            ]}
          />
        </article>
      </div>
    </Section>
  )
}
