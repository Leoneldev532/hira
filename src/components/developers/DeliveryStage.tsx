import { forwardRef } from 'react'
import { HiraAvatar } from '../ui/HiraMark'
import { StatusBar } from '../ui/icons'
import { STEP_LABELS, type DeliveryState } from './useDeliverySimulation'

interface DeliveryStageProps {
  state: DeliveryState
  title: string
  detail: string
  message: string
  refs: {
    phone: React.RefObject<HTMLDivElement | null>
    status: React.RefObject<HTMLDivElement | null>
    bars: React.RefObject<HTMLOListElement | null>
    bubble: React.RefObject<HTMLDivElement | null>
  }
}

const cx = (...names: (string | false)[]) => names.filter(Boolean).join(' ') || undefined

/** Suivi de livraison et téléphone : écran verrouillé avec la notification, puis la conversation. */
export const DeliveryStage = forwardRef<HTMLDivElement, DeliveryStageProps>(function DeliveryStage(
  { state, title, detail, message, refs },
  ref,
) {
  return (
    <div className={cx('stage', state.waiting && 'wait')} ref={ref}>
      <div className="tst" ref={refs.status}>
        <div role="status">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="16" cy="16" r="16" fill="var(--color-brand-tint)" />
            <path
              d="M10 16.5 14.5 21 22.5 11.5"
              fill="none"
              stroke="var(--color-brand)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>
            <b id="say">{title}</b>
            <small id="sub">{detail}</small>
          </span>
        </div>
        <ol id="bars" ref={refs.bars} className={state.reset ? 'raz' : undefined}>
          {STEP_LABELS.map((label, i) => (
            <li key={label} className={i <= state.step ? 'on' : undefined}>
              <span>{label}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="half">
        <div className={cx('ph', state.locked && 'lk', state.notified && 'nw')} id="ph" ref={refs.phone}>
          <i />
          <i />
          <i />
          <i />
          <div className="sc">
            <div className="sb">
              <span className="clk">{state.clock}</span>
              <StatusBar />
            </div>
            <div className="isl" />
            <div className="vw lock" aria-hidden="true">
              <p id="day">{state.day}</p>
              <b className="clk">{state.clock}</b>
              <div className="nt">
                <HiraAvatar />
                <div>
                  <span>
                    Hira <small>maintenant</small>
                  </span>
                  <div className="m1">{message}</div>
                </div>
              </div>
            </div>
            <div className="vw app2">
              <div className="hd">
                <svg viewBox="0 0 11 19" aria-hidden="true">
                  <path d="M9 2 2 9.5 9 17" />
                </svg>
                <HiraAvatar decorative />
                <span>
                  Hira<small>Numéro partagé</small>
                </span>
              </div>
              <div className="talk">
                <span className="day">Aujourd'hui</span>
                <div className="b" id="bb" ref={refs.bubble}>
                  <span className="m1">{message}</span>
                  <time className="clk">{state.clock}</time>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
})
