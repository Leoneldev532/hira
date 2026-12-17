import { useState, type FormEvent } from 'react'
import { links } from '../../data/links'
import { NotConnectedError, isEmail, submitSignIn } from '../../lib/auth'
import { Button } from '../ui/Button'
import { AuthLayout } from './AuthLayout'
import { Field } from './Field'
import { Notice, type NoticeState } from './Notice'

/** Connexion au portail : adresse e-mail et mot de passe. */
export function SignIn() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [notice, setNotice] = useState<NoticeState>(null)
  const [sending, setSending] = useState(false)

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const found = {
      email: isEmail(email) ? undefined : 'Saisissez une adresse e-mail valide.',
      password: password ? undefined : 'Saisissez votre mot de passe.',
    }
    setErrors(found)
    setNotice(null)
    if (found.email || found.password) {
      document.getElementById(found.email ? 'signin-email' : 'signin-password')?.focus()
      return
    }
    setSending(true)
    try {
      await submitSignIn({ email, password })
    } catch (error) {
      setNotice(
        error instanceof NotConnectedError
          ? {
              kind: 'info',
              text: "Ce formulaire n'est pas encore relié au service : rien n'a été envoyé. Branchez l'appel dans src/lib/auth.ts.",
            }
          : { kind: 'error', text: 'Adresse e-mail ou mot de passe incorrect.' },
      )
    } finally {
      setSending(false)
    }
  }

  return (
    <AuthLayout
      documentTitle="Connexion — Hira"
      title="Se connecter"
      subtitle="Retrouvez vos envois, vos clés et vos journaux."
      switchPrompt="Pas encore de compte ?"
      switchLabel="Créer un compte, 14 jours d'essai"
      switchHref={links.register}
    >
      <form className="grid gap-5" onSubmit={onSubmit} noValidate>
        <Field
          id="signin-email"
          label="Adresse e-mail"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            setErrors((current) => ({ ...current, email: undefined }))
          }}
          error={errors.email}
        />
        <Field
          id="signin-password"
          label="Mot de passe"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value)
            setErrors((current) => ({ ...current, password: undefined }))
          }}
          error={errors.password}
        />
        <p className="max-w-none text-[15px] leading-[22px]">
          <a
            className="inline-block py-1 text-brand underline decoration-1 underline-offset-4 hover:text-ink"
            href={links.contact}
          >
            Mot de passe oublié ? Écrire à l'équipe
          </a>
        </p>
        <Notice state={notice} />
        <Button variant="dark" className="w-full" type="submit" disabled={sending}>
          {sending ? 'Connexion…' : 'Se connecter'}
        </Button>
      </form>
    </AuthLayout>
  )
}
