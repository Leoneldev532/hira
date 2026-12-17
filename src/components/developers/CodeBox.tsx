import { useState } from 'react'
import { snippets, type RequestValues } from '../../data/request'
import { Tabs } from './Tabs'

const HIGHLIGHTED = /^\s*"(customer_name|order_reference)"/

interface CodeBoxProps {
  values: RequestValues
  language: number
  onLanguageChange: (index: number) => void
}

/** Code d'exemple dans deux langages ; les deux champs saisis sont surlignés dans le texte. */
export function CodeBox({ values, language, onLanguageChange }: CodeBoxProps) {
  const lines = snippets[language].code(values).split('\n')
  return (
    <div className="box">
      <Tabs
        labels={snippets.map((s) => s.label)}
        selected={language}
        onSelect={onLanguageChange}
        controls="code"
        label="Langage"
      />
      <pre id="code" role="tabpanel" tabIndex={0}>
        {lines.map((line, i) => {
          const indent = line.match(/^\s*/)![0]
          return (
            <span key={i}>
              {i > 0 && '\n'}
              {HIGHLIGHTED.test(line) ? (
                <>
                  {indent}
                  <mark>{line.slice(indent.length)}</mark>
                </>
              ) : (
                line
              )}
            </span>
          )
        })}
      </pre>
    </div>
  )
}

type CopyLabel = 'Copier le code' | 'Copié' | 'Texte sélectionné, copiez-le'

/** Bouton de copie : presse-papiers si possible, sinon sélection du texte pour copier à la main. */
export function CopyButton() {
  const [label, setLabel] = useState<CopyLabel>('Copier le code')

  const copy = async () => {
    const code = document.getElementById('code')
    if (!code) return
    try {
      await navigator.clipboard.writeText(code.textContent ?? '')
      setLabel('Copié')
    } catch {
      getSelection()?.selectAllChildren(code)
      setLabel('Texte sélectionné, copiez-le')
    }
  }

  return (
    <button className="cp" id="copy" type="button" onClick={copy}>
      {label}
    </button>
  )
}
