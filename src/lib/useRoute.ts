import { useEffect, useState } from 'react'

export type Route = 'home' | 'register' | 'login'

const ROUTES: Record<string, Route> = { '#/inscription': 'register', '#/connexion': 'login' }

const read = (): Route => ROUTES[window.location.hash] ?? 'home'

/** Page affichée, d'après le # de l'adresse : `#/inscription`, `#/connexion`, sinon l'accueil. */
export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(read)

  useEffect(() => {
    const onChange = () => {
      const next = read()
      setRoute((current) => {
        if (current !== next) window.scrollTo(0, 0)
        return next
      })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}
