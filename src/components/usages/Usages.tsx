import { useRef, useState } from 'react'
import { Section } from '../layout/Section'
import { bubbleShell } from '../ui/Bubble'
import { cx } from '../../lib/cx'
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

  return (
    <b
      ref={element}
      className="mx-1 text-[60px] font-medium tracking-[-2.6px] tabular-nums max-[480px]:text-[50px] max-[480px]:tracking-[-2px]"
    >
      {text}
    </b>
  )
}

interface Message {
  text: string
  time: string
  /** `me` : message du client (à droite) ; `nx` : suite d'un message, sans queue. */
  kind?: 'me' | 'nx'
}

type Variant = 'ta' | 'tb'

const Words = ({ text }: { text: string }) => (
  <>
    {text.split(/( )/).map((part, i) =>
      part === ' ' ? (
        <span key={i}> </span>
      ) : (
        <span key={i} className="inline-block whitespace-pre" data-word>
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

/** Couleurs de la bulle selon le téléphone et l'expéditeur. */
const bubbleTone = {
  ta: { other: '[--bc:var(--color-white)] text-sage-8', me: '[--bc:var(--color-white)] text-sage-8' },
  tb: { other: '[--bc:var(--color-sage-15)] text-white', me: '[--bc:var(--color-green-20)] text-white' },
}

function ChatBubble({ text, time, kind, variant }: Message & { variant: Variant }) {
  const me = kind === 'me'
  return (
    <div
      className={cx(
        bubbleShell,
        'max-w-[88%] px-[9px] pt-1.5 pb-2 text-[16px] leading-[21px] tracking-[-.1px] shadow-[0_1px_.5px_var(--color-sage-6-2-a13)]',
        'before:h-[13px] before:w-[9px]',
        bubbleTone[variant][me ? 'me' : 'other'],
        me
          ? 'mr-2 rounded-[8px_0_8px_8px] before:right-[-8px] before:left-auto before:-scale-x-100'
          : 'ml-2 rounded-[0_8px_8px_8px] before:-left-2',
        kind === 'nx' && 'rounded-lg before:hidden',
      )}
      data-bubble
      data-h={time}
    >
      <span>
        <Words text={text} />
        <span className={cx('inline-block h-px', me ? 'w-[62px]' : 'w-[42px]')} />
      </span>
      <span className="absolute right-2 bottom-1 flex items-center gap-1 text-[12px] leading-[15px] opacity-65 [&_svg]:h-2.5 [&_svg]:w-4 [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:stroke-[1.5] [&_svg]:[stroke-linecap:round] [&_svg]:[stroke-linejoin:round]">
        {time}
        {me && <DoubleTick />}
      </span>
    </div>
  )
}

/** Mise en forme propre à chaque téléphone : A = titane, coins très ronds ; B = graphite, interface sombre. */
const looks = {
  ta: {
    buttons: [
      'left-[-6px] top-[116px] h-[26px]',
      'left-[-6px] top-[164px] h-[50px]',
      'left-[-6px] top-[226px] h-[50px]',
      'right-[-6px] top-[184px] h-[78px] -scale-x-100',
    ].map(
      (place) =>
        `${place} rounded-[2px_0_0_2px] bg-[linear-gradient(90deg,var(--color-neutral-51),var(--color-neutral-80))]`,
    ),
    frame:
      'rounded-[52px] bg-sage-4 p-[5px] shadow-[0_0_0_1px_var(--color-neutral-46),0_0_0_3px_var(--color-neutral-80),0_0_0_3.5px_var(--color-neutral-51),0_24px_48px_-8px_var(--color-green-11-a28)]',
    screen:
      "rounded-[47px] bg-sage-92-2 [--wall:var(--wall-a)] before:absolute before:top-[11px] before:left-1/2 before:-ml-11 before:h-[26px] before:w-[88px] before:rounded-[13px] before:bg-black before:content-[''] after:absolute after:top-[19px] after:left-1/2 after:ml-6 after:size-2.5 after:rounded-full after:bg-[radial-gradient(circle_at_40%_40%,var(--color-blue-25),var(--color-blue-7)_65%)] after:content-['']",
    bar: 'h-[50px] bg-white font-semibold pt-1 pr-[26px] pl-[34px] text-[15px]',
    top: 'relative flex-col gap-[5px] bg-white px-4 pt-1.5 pb-3 text-center',
    avatar: 'size-11',
    back: 'absolute top-5 left-[18px] text-brand',
  },
  tb: {
    buttons: [
      'right-[-8px] top-[120px] h-[88px] bg-sage-24',
      'right-[-8px] top-[232px] h-[46px] bg-mint',
    ].map((place) => `${place} rounded-[0_2px_2px_0]`),
    frame:
      'rounded-[26px] bg-sage-2 p-1 shadow-[0_0_0_1px_var(--color-sage-5),0_0_0_4px_var(--color-sage-24),0_0_0_5px_var(--color-sage-9),0_28px_52px_-8px_var(--color-black-a50)]',
    screen:
      "rounded-[22px] bg-sage-7 text-white [--wall:var(--wall-b)] before:absolute before:top-[11px] before:left-1/2 before:-ml-[7px] before:size-3.5 before:rounded-full before:bg-[radial-gradient(circle_at_42%_40%,var(--color-blue-22),var(--color-black)_55%)] before:shadow-[0_0_0_1.5px_var(--color-black)] before:content-['']",
    bar: 'h-9 px-[18px] text-[14px] font-medium',
    top: 'bg-sage-11 px-3.5 py-2.5',
    avatar: 'size-9',
    back: 'w-[18px]',
  },
}

interface PhoneProps {
  variant: Variant
  header: (look: (typeof looks)[Variant]) => React.ReactNode
  messages: Message[]
}

/** Téléphone avec sa conversation animée. */
function Phone({ variant, header, messages }: PhoneProps) {
  const crop = useRef<HTMLDivElement>(null)
  useBubbleSequence(crop)
  const look = looks[variant]
  return (
    <div
      className="relative mx-auto mt-10 h-[432px] w-[min(100%,340px)] text-left [container-type:inline-size]"
      aria-hidden="true"
      data-static
      ref={crop}
    >
      <div className="absolute inset-x-0 top-0 h-[700px] text-[clamp(13px,4.7cqw,16px)]">
        {look.buttons.map((button) => (
          <i key={button} className={cx('absolute w-[3px]', button)} />
        ))}
        <div className={cx('h-full', look.frame)}>
          <div className={cx('relative flex h-full flex-col overflow-hidden', look.screen)}>
            <div
              className={cx(
                'flex items-center justify-between [&_svg]:h-[.75em] [&_svg]:w-auto [&_svg]:fill-current',
                look.bar,
              )}
            >
              <span>14:24</span>
              <StatusBar />
            </div>
            <div
              className={cx(
                'flex items-center gap-[.65em] text-[16px] leading-[1.25] font-medium [&_small]:m-0 [&_small]:block [&_small]:font-sans [&_small]:text-[13px] [&_small]:leading-[1.3] [&_small]:font-normal [&_small]:tracking-normal [&_small]:normal-case [&_small]:opacity-65',
                look.top,
              )}
            >
              {header(look)}
            </div>
            <div className="flex flex-1 flex-col gap-2.5 bg-(image:--wall) bg-size-[190px] bg-position-[0_0] px-2.5 py-3.5">
              {messages.map((message) => (
                <div
                  key={message.text}
                  className={cx(
                    'flex items-end',
                    message.kind === 'nx' && '-mt-[7px]',
                    message.kind === 'me' && 'justify-end',
                  )}
                >
                  <ChatBubble {...message} variant={variant} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const article =
  'flex flex-col overflow-hidden rounded-xl px-10 pt-10 pb-0 text-center max-[860px]:px-5 max-[860px]:pt-8'
const h3 = 'text-[18px] leading-[27px] font-normal tracking-[-.198px]'
const copy = 'mx-auto mt-2 max-w-[40ch] text-[16px] leading-6 tracking-[-.176px] text-balance'
const price =
  'mx-auto mt-6 max-w-none text-[18px] leading-[60px] tracking-[-.2px] whitespace-nowrap max-[480px]:text-[16px] max-[480px]:leading-[50px]'
const back =
  'h-[18px] w-2.5 fill-none stroke-current stroke-[2.2] [stroke-linecap:round] [stroke-linejoin:round]'

/** Deux usages : le numéro partagé Hira, ou votre propre numéro WhatsApp. */
export function Usages() {
  return (
    <Section id="usages" junction>
      <SectionHead
        title="Notre numéro,"
        accent="ou le vôtre"
        lead="Commencez sans rien installer. Branchez votre ligne le jour où vous en avez besoin."
      />
      <div className="grid grid-cols-2 gap-6 max-[860px]:grid-cols-1">
        <article className={cx(article, 'bg-green-94')}>
          <h3 className={h3}>Le numéro partagé Hira</h3>
          <p className={cx(copy, 'text-ink-a65')}>
            Vos clients sont prévenus à chaque commande et à chaque paiement.
          </p>
          <p className={cx(price, 'text-brand')} data-static>
            Dès <CountUp value={1990} />
            {` F${NBSP}CFA par${NBSP}mois`}
          </p>
          <Phone
            variant="ta"
            header={(look) => (
              <>
                <svg className={cx(back, look.back)} viewBox="0 0 10 18">
                  <path d="M8 2 2 9 8 16" />
                </svg>
                <HiraAvatar className={cx('flex-none', look.avatar)} />
                <span>
                  Hira<small>Numéro partagé</small>
                </span>
              </>
            )}
            messages={[
              { text: 'Bonjour Awa, votre commande #3012 est confirmée.', time: '14:24' },
              { text: 'Elle part en livraison.', time: '14:52', kind: 'nx' },
            ]}
          />
        </article>
        <article className={cx(article, 'bg-brand text-white')} data-night>
          <h3 className={h3}>Votre numéro WhatsApp</h3>
          <p className={cx(copy, 'text-white-a82')}>
            Vous écrivez au nom de votre marque, et vos clients peuvent vous répondre.
          </p>
          <p className={cx(price, 'text-white')} data-static>
            Dès <CountUp value={3990} />
            {` F${NBSP}CFA par${NBSP}mois`}
          </p>
          <Phone
            variant="tb"
            header={(look) => (
              <>
                <svg className={cx(back, look.back)} viewBox="0 0 18 18">
                  <path d="M16 9H2.500M8 3 2 9 8 15" />
                </svg>
                <u className="grid size-9 flex-none place-items-center rounded-[10px] bg-amber-83 font-semibold text-amber-18 no-underline">
                  J
                </u>
                <span>
                  Jomo Kitchen<small>Votre marque</small>
                </span>
              </>
            )}
            messages={[
              { text: 'Bonjour Awa, votre commande #3012 est confirmée.', time: '14:24' },
              { text: 'Merci, à quelle heure\u00a0?', time: '14:25', kind: 'me' },
              { text: 'Vers 19 h, devant chez vous.', time: '14:26' },
            ]}
          />
        </article>
      </div>
    </Section>
  )
}
