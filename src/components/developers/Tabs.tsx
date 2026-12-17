import { useRef } from 'react'
import { cx } from '../../lib/cx'

interface TabsProps {
  labels: string[]
  selected: number
  onSelect: (index: number) => void
  /** Identifiant du panneau commandé par les onglets. */
  controls: string
  label: string
}

/** Onglets accessibles : clic, ou flèches gauche et droite pour passer de l'un à l'autre. */
export function Tabs({ labels, selected, onSelect, controls, label }: TabsProps) {
  const list = useRef<HTMLDivElement>(null)

  const onKeyDown = (event: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key as 'ArrowRight' | 'ArrowLeft']
    if (!step || !list.current) return
    event.preventDefault()
    const tabs = [...list.current.children] as HTMLElement[]
    const next = (tabs.indexOf(document.activeElement as HTMLElement) + step + tabs.length) % tabs.length
    tabs[next].focus()
    onSelect(next)
  }

  return (
    <div
      className="flex border-b border-sage-90 bg-neutral-97"
      role="tablist"
      aria-label={label}
      id="ctabs"
      ref={list}
      onKeyDown={onKeyDown}
    >
      {labels.map((text, i) => (
        <button
          key={text}
          type="button"
          role="tab"
          aria-controls={controls}
          aria-selected={i === selected}
          tabIndex={i === selected ? 0 : -1}
          onClick={() => onSelect(i)}
          className={cx(
            'min-h-[37px] cursor-pointer border-0 px-3 py-2 font-sans text-[16px] leading-[21px] font-normal tracking-normal normal-case',
            'focus-visible:shadow-none focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-brand',
            i === selected
              ? 'bg-white text-black shadow-[inset_0_-2px_var(--color-brand)]'
              : 'bg-transparent text-neutral-42',
          )}
        >
          {text}
        </button>
      ))}
    </div>
  )
}
