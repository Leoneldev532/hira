import { forwardRef } from 'react'
import { HiraAvatar } from '../ui/HiraMark'
import { StatusBar } from '../ui/icons'
import { bubbleBrand, bubbleShell } from '../ui/Bubble'
import { cx } from '../../lib/cx'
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

const sideButton =
  'absolute left-[-6px] w-[3px] rounded-[2px_0_0_2px] bg-[linear-gradient(90deg,var(--color-neutral-37),var(--color-neutral-65))]'

/** Un des deux écrans superposés du téléphone (verrouillé, conversation). */
const screen =
  'absolute inset-0 origin-[50%_25%] [transition:opacity_.35s,scale_.45s_cubic-bezier(.2,.8,.2,1)]'

/** Suivi de livraison et téléphone : écran verrouillé avec la notification, puis la conversation. */
export const DeliveryStage = forwardRef<HTMLDivElement, DeliveryStageProps>(function DeliveryStage(
  { state, title, detail, message, refs },
  ref,
) {
  return (
    <div
      className="group/stage flex flex-col items-center gap-8 overflow-hidden border-l border-sage-90 bg-sage-95 px-7 pt-8 pb-0 max-[940px]:border-t max-[940px]:border-l-0 max-[420px]:px-3"
      data-wait={state.waiting || undefined}
      data-static
      ref={ref}
    >
      <div
        className="relative z-2 my-auto w-[min(500px,100%)] rounded-[10px] border border-sage-90 bg-white px-4 pt-3.5 pb-4 shadow-[0_18px_36px_-8px_var(--color-green-8-a20)] group-data-wait/stage:invisible"
        ref={refs.status}
      >
        <div className="flex items-center gap-3" role="status">
          <svg className="size-8 flex-none" viewBox="0 0 32 32" aria-hidden="true">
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
            <b className="block text-[16px] leading-[1.3] font-medium" id="say">
              {title}
            </b>
            <small className="block text-[14px] leading-[1.35] text-neutral-42" id="sub">
              {detail}
            </small>
          </span>
        </div>
        <ol
          id="bars"
          ref={refs.bars}
          className="group/bars mt-[13px] grid grid-cols-4 gap-[3px]"
          data-reset={state.reset || undefined}
        >
          {STEP_LABELS.map((label, i) => (
            <li
              key={label}
              className={cx(
                'text-[13px] before:mb-[5px] before:block before:h-1.5',
                'before:[background:linear-gradient(var(--color-mint),var(--color-mint))_0_0/var(--fill,0%)_100%_no-repeat_var(--color-sage-92)]',
                'before:[transition:background-size_var(--t,.4s)_cubic-bezier(.3,.3,.5,1)] group-data-reset/bars:before:[transition:none]',
                'first:before:rounded-[3px_0_0_3px] last:before:rounded-[0_3px_3px_0]',
                i <= state.step ? 'text-black [--fill:100%]' : 'text-neutral-42',
              )}
            >
              <span
                className={cx(
                  'block [transition:opacity_.35s_.1s,translate_.45s_.1s_cubic-bezier(.2,.8,.3,1)] group-data-reset/bars:[transition:none]',
                  i <= state.step ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0',
                )}
              >
                {label}
              </span>
            </li>
          ))}
        </ol>
      </div>
      <div className="relative aspect-[500/520] w-[min(100%,500px)] [container-type:inline-size]">
        <div
          className={cx(
            'group/ph absolute top-0 left-0 h-[200%] w-full rounded-[4.1em] bg-sage-3 p-[.36em] text-[3.2cqw]',
            'shadow-[0_0_0_1px_var(--color-neutral-37),0_0_0_2.5px_var(--color-neutral-65),0_0_0_3px_var(--color-neutral-37),0_1.6em_3.6em_var(--color-green-8-a22)]',
            'group-data-wait/stage:invisible data-notified:animate-buzz',
          )}
          id="ph"
          data-locked={state.locked || undefined}
          data-notified={state.notified || undefined}
          ref={refs.phone}
        >
          <i className={cx(sideButton, 'top-[11em] h-[2.4em]')} />
          <i className={cx(sideButton, 'top-[15.4em] h-[4.6em]')} />
          <i className={cx(sideButton, 'top-[21.2em] h-[4.6em]')} />
          <i className={cx(sideButton, 'top-[17em] right-[-6px] left-auto h-[7.2em] -scale-x-100')} />
          <div className="relative isolate h-full overflow-hidden rounded-[3.75em] bg-white">
            <div className="absolute inset-x-0 top-0 z-5 flex h-[4.2em] items-center justify-between pr-[2.3em] pl-[2.9em] font-semibold transition-colors duration-300 group-data-locked/ph:text-white [&_svg]:h-[1.07em] [&_svg]:w-[5.4em] [&_svg]:fill-current">
              <span className="text-[1.2em] tracking-[-.01em]">{state.clock}</span>
              <StatusBar />
            </div>
            <div className="absolute top-[1em] left-1/2 z-6 -ml-[3.8em] h-[2.2em] w-[7.6em] rounded-[1.1em] bg-black after:absolute after:top-[.7em] after:right-[.7em] after:size-[.8em] after:rounded-full after:bg-[radial-gradient(circle_at_40%_40%,var(--color-blue-25),var(--color-blue-7)_65%)] after:content-['']" />
            <div
              className={cx(
                screen,
                'pointer-events-none bg-[radial-gradient(100%_34%_at_88%_4%,var(--color-green-43)_0,transparent_70%),radial-gradient(100%_30%_at_8%_50%,var(--color-green-32)_0,transparent_70%)] bg-green-11 pt-[5.2em] text-center text-white opacity-0 group-data-locked/ph:opacity-100',
              )}
              aria-hidden="true"
            >
              <p className="max-w-none text-[1.25em] font-medium" id="day">
                {state.day}
              </p>
              <b className="block text-[6.4em] leading-none font-medium tracking-[-.045em] tabular-nums">
                {state.clock}
              </b>
              <div
                className={cx(
                  'absolute top-[16.4em] right-[1em] left-[1em] grid grid-cols-[3.2em_minmax(0,1fr)] items-center gap-[.9em] rounded-[1.7em] bg-white-a94 px-[1.1em] py-[1em] text-left leading-[1.35] text-black',
                  '-translate-y-[2em] scale-[.94] opacity-0 [transition:opacity_.3s,translate_.5s_cubic-bezier(.2,1.3,.4,1),scale_.5s_cubic-bezier(.2,1.3,.4,1)]',
                  'group-data-notified/ph:translate-y-0 group-data-notified/ph:scale-100 group-data-notified/ph:opacity-100',
                )}
              >
                <HiraAvatar />
                <div className="text-[max(14px,1.1em)]">
                  <span className="flex justify-between font-semibold">
                    Hira <small className="text-[.9em] font-normal text-neutral-42">maintenant</small>
                  </span>
                  <div>{message}</div>
                </div>
              </div>
            </div>
            <div
              className={cx(
                screen,
                'flex flex-col bg-sage-95-2 group-data-locked/ph:scale-[.94] group-data-locked/ph:opacity-0',
              )}
            >
              <div className="flex items-center gap-[.9em] border-b border-sage-90 bg-white pt-[4.6em] pr-[1.4em] pb-[1em] pl-[1.1em] leading-[1.2]">
                <svg
                  className="h-[1.5em] w-[.9em] fill-none stroke-brand stroke-[2.2] [stroke-linecap:round] [stroke-linejoin:round]"
                  viewBox="0 0 11 19"
                  aria-hidden="true"
                >
                  <path d="M9 2 2 9.5 9 17" />
                </svg>
                <HiraAvatar decorative />
                <span className="text-[max(15px,1.25em)] font-semibold">
                  Hira
                  <small className="block text-[max(13px,.8em)] font-normal text-neutral-42">
                    Numéro partagé
                  </small>
                </span>
              </div>
              <div className="flex flex-col gap-[1.2em] px-[1.2em] py-[1.3em]">
                <span className="self-center rounded-[1em] bg-white px-[1em] py-[.25em] text-[max(13px,.88em)] text-neutral-42">
                  Aujourd'hui
                </span>
                <div
                  className={cx(
                    bubbleShell,
                    bubbleBrand,
                    'mr-1 ml-[13px] self-stretch rounded-[0_12px_12px_12px] px-[1em] pt-[.8em] pb-[1.7em] text-[max(16px,1.35em)] leading-[1.4]',
                    'before:-left-[13px] before:h-5 before:w-3.5',
                  )}
                  id="bb"
                  data-bubble
                  ref={refs.bubble}
                >
                  <span>{message}</span>
                  <time className="absolute right-[1.1em] bottom-[.8em] text-[max(13px,.68em)] leading-none">
                    {state.clock}
                  </time>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
})
