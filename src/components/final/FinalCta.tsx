import { useEffect, useRef } from 'react'
import { links } from '../../data/links'
import { Section } from '../layout/Section'
import { ButtonLink } from '../ui/Button'
import { ArrowRight } from '../ui/icons'
import { h2Class, leadClass } from '../ui/SectionHead'
import { cx } from '../../lib/cx'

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
    <Section
      id="final"
      band={false}
      wrapper={false}
      ruled
      className="isolate flex min-h-[460px] items-center overflow-hidden bg-green-91 py-[72px] text-center max-[767px]:min-h-[420px] max-[767px]:py-14"
    >
      <div
        className="absolute -inset-x-[6%] -top-[6%] -bottom-[3%] -z-1 animate-aur bg-(image:--mesh) bg-cover bg-[position:50%_100%] [animation-play-state:paused] [&.go]:[animation-play-state:running] max-[700px]:bg-[position:78%_100%]"
        aria-hidden="true"
        ref={aurora}
      />
      <div className="mx-auto w-full px-[39px] max-[767px]:px-[19px]">
        <h2 className={cx(h2Class, 'mx-auto max-w-[20ch]')}>
          Prévenez votre premier client <span className="text-brand">aujourd'hui</span>
        </h2>
        <p
          className={cx(
            leadClass.replace('text-ink-a65', 'text-sage-16-2').replace(' max-[767px]:mt-4', ''),
            'mx-auto',
          )}
        >
          Créez votre compte et envoyez-vous une confirmation de test. L'essai dure 14 jours, sans carte.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink variant="dark" href={links.register}>
            Essayez Hira 14 jours
            <ArrowRight />
          </ButtonLink>
          <ButtonLink variant="lightStrong" href={links.docs}>
            Lire la documentation
          </ButtonLink>
        </div>
      </div>
    </Section>
  )
}
