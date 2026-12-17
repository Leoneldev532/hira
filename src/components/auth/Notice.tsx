import { cx } from '../../lib/cx'

export type NoticeState = { kind: 'success' | 'info' | 'error'; text: string } | null

const tones = {
  success: 'border-brand bg-brand-tint text-brand-deep',
  info: 'border-ink-a28 bg-neutral-97 text-ink',
  error: 'border-error bg-error-tint text-error',
}

/** Message de retour sous un formulaire (réussite, information ou échec). */
export function Notice({ state }: { state: NoticeState }) {
  if (!state) return null
  return (
    <p
      className={cx('max-w-none border px-3.5 py-3 text-[15px] leading-[22px]', tones[state.kind])}
      role={state.kind === 'error' ? 'alert' : 'status'}
    >
      {state.text}
    </p>
  )
}
