import { useEffect, useRef } from 'react'
import { links } from '../../data/links'
import { Section } from '../layout/Section'
import { ArrowRight } from '../ui/icons'

/** Appel final : le dégradé n'est animé que lorsque la section est visible. */
export function FinalCta() {
  const aurora = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = aurora.current
    if (!element?.parentElement) return
    const observer = new IntersectionObserver(([entry]) =>
      element.classList.toggle('go', entry.isIntersecting),
    )
    observer.observe(element.parentElement)
    return () => observer.disconnect()
  }, [])

  return (
    <Section id="final" className="" wrapper={false}>
      <div className="aur" aria-hidden="true" ref={aurora} />
      <div className="w">
        <h2>
          Prévenez votre premier client <span>aujourd'hui</span>
        </h2>
        <p className="lead">
          Créez votre compte et envoyez-vous une confirmation de test. L'essai dure 14 jours, sans carte.
        </p>
        <div className="acts">
          <a className="btn" href={links.register}>
            Essayez Hira 14 jours
            <ArrowRight />
          </a>
          <a className="btn l" href={links.docs}>
            Lire la documentation
          </a>
        </div>
      </div>
    </Section>
  )
}
