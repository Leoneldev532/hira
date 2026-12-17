import { useRef } from 'react'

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
    <div className="ch" role="tablist" aria-label={label} id="ctabs" ref={list} onKeyDown={onKeyDown}>
      {labels.map((text, i) => (
        <button
          key={text}
          type="button"
          role="tab"
          aria-controls={controls}
          aria-selected={i === selected}
          tabIndex={i === selected ? 0 : -1}
          onClick={() => onSelect(i)}
        >
          {text}
        </button>
      ))}
    </div>
  )
}
