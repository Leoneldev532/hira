import { useState, type FormEvent } from 'react'
import { links } from '../../data/links'
import { MIN_PASSWORD, NotConnectedError, isEmail, isPhone, submitSignUp } from '../../lib/auth'
import { Button } from '../ui/Button'
import { AuthLayout } from './AuthLayout'
import { Field } from './Field'
import { Notice, type NoticeState } from './Notice'

const empty = { company: '', name: '', email: '', whatsapp: '', password: '', confirm: '' }
type Values = typeof empty
type Errors = Partial<Record<keyof Values, string>>

function validate(v: Values): Errors {
  const errors: Errors = {}
  if (!v.company.trim()) errors.company = "Indiquez le nom de l'entreprise ou du compte."
  if (!v.name.trim()) errors.name = 'Indiquez votre nom.'
  if (!isEmail(v.email)) errors.email = 'Saisissez une adresse e-mail valide.'
  if (v.whatsapp.trim() && !isPhone(v.whatsapp)) {
    errors.whatsapp = 'Saisissez un numéro avec son indicatif, par exemple +237 6 90 12 34 56.'
  }
  if (v.password.length < MIN_PASSWORD) {
    errors.password = `Le mot de passe doit faire au moins ${MIN_PASSWORD} caractères.`
  }
  if (v.confirm !== v.password) errors.confirm = 'Les deux mots de passe ne sont pas identiques.'
  return errors
}

/** Création de compte : mêmes champs que sur le portail, avec un essai de 14 jours sans carte. */
export function SignUp() {
  const [values, setValues] = useState<Values>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [notice, setNotice] = useState<NoticeState>(null)
  const [sending, setSending] = useState(false)

  const set = (key: keyof Values) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setValues((current) => ({ ...current, [key]: event.target.value }))
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    setNotice(null)
    if (Object.keys(found).length) {
      document.getElementById(`signup-${Object.keys(found)[0]}`)?.focus()
      return
    }
    setSending(true)
    try {
      await submitSignUp(values)
      setNotice({
        kind: 'success',
        text: 'Compte créé. Confirmez votre adresse e-mail pour ouvrir le portail.',
      })
    } catch (error) {
      setNotice(
        error instanceof NotConnectedError
          ? {
              kind: 'info',
              text: "Ce formulaire n'est pas encore relié au service : rien n'a été envoyé. Branchez l'appel dans src/lib/auth.ts.",
            }
          : { kind: 'error', text: "Le compte n'a pas pu être créé. Réessayez dans un instant." },
      )
    } finally {
      setSending(false)
    }
  }

  return (
    <AuthLayout
      documentTitle="Créer un compte — Hira"
      title="Créer votre compte"
      subtitle="14 jours d'essai gratuit, sans carte bancaire."
      switchPrompt="Vous avez déjà un compte ?"
      switchLabel="Se connecter"
      switchHref={links.login}
    >
      <ul className="mb-8 grid gap-2 text-[15px] leading-[22px] text-ink-a65">
        <li className="flex gap-2.5">
          <Dot />
          L'essai démarre à l'inscription ; l'adresse e-mail se confirme pour accéder au portail.
        </li>
        <li className="flex gap-2.5">
          <Dot />0 % de marge sur les conversations WhatsApp facturées par Meta.
        </li>
      </ul>
      <form className="grid gap-5" onSubmit={onSubmit} noValidate>
        <Field
          id="signup-company"
          label="Nom de l'entreprise ou du compte"
          autoComplete="organization"
          value={values.company}
          onChange={set('company')}
          error={errors.company}
        />
        <Field
          id="signup-name"
          label="Votre nom"
          autoComplete="name"
          value={values.name}
          onChange={set('name')}
          error={errors.name}
        />
        <Field
          id="signup-email"
          label="Adresse e-mail"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={set('email')}
          error={errors.email}
        />
        <Field
          id="signup-whatsapp"
          label="WhatsApp (recommandé, pour les rappels essai / facture)"
          type="tel"
          autoComplete="tel"
          placeholder="+237 6 90 12 34 56"
          value={values.whatsapp}
          onChange={set('whatsapp')}
          error={errors.whatsapp}
        />
        <Field
          id="signup-password"
          label={`Mot de passe (${MIN_PASSWORD} caractères minimum)`}
          type="password"
          autoComplete="new-password"
          value={values.password}
          onChange={set('password')}
          error={errors.password}
        />
        <Field
          id="signup-confirm"
          label="Confirmer le mot de passe"
          type="password"
          autoComplete="new-password"
          value={values.confirm}
          onChange={set('confirm')}
          error={errors.confirm}
        />
        <p className="max-w-none text-[14px] leading-5 text-ink-a60">
          En créant un compte, vous acceptez les{' '}
          <a className="text-brand underline underline-offset-2 hover:text-ink" href={links.terms}>
            conditions d'utilisation
          </a>{' '}
          et la{' '}
          <a className="text-brand underline underline-offset-2 hover:text-ink" href={links.privacy}>
            politique de confidentialité
          </a>
          .
        </p>
        <Notice state={notice} />
        <Button variant="dark" className="w-full" type="submit" disabled={sending}>
          {sending ? 'Création en cours…' : "Créer mon compte et commencer l'essai"}
        </Button>
      </form>
    </AuthLayout>
  )
}

const Dot = () => <span className="mt-2 size-1.5 flex-none bg-brand" aria-hidden="true" />
