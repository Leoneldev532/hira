import { useId, useState, type InputHTMLAttributes, type ReactNode } from 'react'
import { cx } from '../../lib/cx'

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: ReactNode
  /** Précision sous le champ, quand tout va bien. */
  hint?: string
  /** Message d'erreur : remplace la précision et colore le champ. */
  error?: string
}

/** Champ de formulaire : libellé au-dessus, précision ou erreur en dessous. Le mot de passe se révèle. */
export function Field({ label, hint, error, type = 'text', className, id: givenId, ...input }: FieldProps) {
  const generated = useId()
  const id = givenId ?? generated
  const [shown, setShown] = useState(false)
  const isPassword = type === 'password'
  const note = error ?? hint

  return (
    <div className={className}>
      <label className="mb-1.5 block text-[15px] leading-[22px] text-ink" htmlFor={id}>
        {label}
      </label>
      <div className="relative">
        <input
          {...input}
          id={id}
          type={isPassword && shown ? 'text' : type}
          aria-invalid={error ? true : undefined}
          aria-describedby={note ? `${id}-note` : undefined}
          className={cx(
            'min-h-12 w-full border bg-white px-3.5 py-2.5 text-[16px] leading-6 text-black placeholder:text-neutral-56',
            'focus-visible:shadow-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-brand',
            error ? 'border-error' : 'border-ink-a28 hover:border-ink',
            isPassword && 'pr-24',
          )}
        />
        {isPassword && (
          <button
            type="button"
            className="absolute inset-y-0 right-0 border-0 bg-transparent px-3.5 font-mono text-[12px] leading-4 tracking-[-.01em] text-brand uppercase hover:text-ink"
            aria-pressed={shown}
            onClick={() => setShown((value) => !value)}
          >
            {shown ? 'Masquer' : 'Afficher'}
          </button>
        )}
      </div>
      {note && (
        <p
          id={`${id}-note`}
          className={cx('mt-1.5 text-[14px] leading-5', error ? 'text-error' : 'text-ink-a60')}
          role={error ? 'alert' : undefined}
        >
          {note}
        </p>
      )}
    </div>
  )
}
