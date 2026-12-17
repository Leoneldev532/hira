import { Fragment, useRef } from 'react'
import { links } from '../../data/links'
import { useHeroSignal } from '../../hooks/useHeroSignal'
import { ButtonLink } from '../ui/Button'
import { CheckSmall } from '../ui/icons'
import hand from '../../assets/main.webp'
import handMobile from '../../assets/main-mobile.webp'

const HEADLINE = ['Confirmez', 'les', 'commandes', 'sur', 'WhatsApp,', 'sans', 'brancher', 'votre', 'numéro.']

/** Héros : le titre est le message qui sort du téléphone tenu par la main. */
export function Hero() {
  const hero = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const handImage = useRef<HTMLImageElement>(null)
  const headline = useRef<HTMLDivElement>(null)
  useHeroSignal({ hero, hand: handImage, headline, canvas })

  return (
    <section id="hero" ref={hero} className="relative isolate overflow-hidden bg-brand text-white">
      <canvas id="sig" ref={canvas} aria-hidden="true" className="absolute inset-0 -z-1 h-full w-full" />
      <div className="relative mx-auto flex min-h-[clamp(700px,100svh,880px)] w-full max-w-[1240px] items-center justify-end px-10 pt-24 pb-12 max-[1099px]:block max-[1099px]:min-h-0 max-[1099px]:pt-22 max-[1099px]:pb-14 max-[767px]:px-5 max-[700px]:pt-21 max-[700px]:pb-10">
        <picture style={{ display: 'contents' }}>
          <source media="(max-width:700px)" srcSet={handMobile} />
          <img
            className="absolute right-[calc(50%+100px)] bottom-11 h-auto w-[max(1000px,50vw)] max-w-none origin-[60%_60%] max-[1099px]:relative max-[1099px]:right-auto max-[1099px]:bottom-auto max-[1099px]:ml-[calc(50%-660px)] max-[1099px]:block max-[1099px]:w-[880px] max-[700px]:-ml-[190px] max-[700px]:w-[500px]"
            id="hnd"
            ref={handImage}
            src={hand}
            width={1400}
            height={794}
            alt="Une main tient un téléphone"
            fetchPriority="high"
          />
        </picture>
        <div className="relative -mt-14 w-[min(50%_+_50px,650px)] max-[1099px]:mx-0 max-[1099px]:mb-0 max-[1099px]:-mt-7 max-[1099px]:w-auto max-[1099px]:max-w-[640px] max-[700px]:mr-0 max-[700px]:-mt-3.5 max-[700px]:ml-3.5">
          <div
            className="relative origin-[0_0] rounded-[0_22px_22px_22px] bg-white pt-7 pr-[30px] pb-12 pl-[34px] text-sage-8 before:absolute before:top-0 before:-left-[23px] before:h-[37px] before:w-[26px] before:bg-white before:content-[''] before:[-webkit-mask:var(--tail)_0_0/100%_100%_no-repeat] before:[mask:var(--tail)_0_0/100%_100%_no-repeat] max-[700px]:rounded-[0_14px_14px_14px] max-[700px]:px-[18px] max-[700px]:pt-4 max-[700px]:pb-[26px] max-[700px]:before:-left-3.5 max-[700px]:before:h-[23px] max-[700px]:before:w-4"
            id="big"
            ref={headline}
          >
            <h1 className="m-0 max-w-none text-[53px] leading-[60px] font-normal tracking-[-.032em] text-wrap max-[1239px]:text-[clamp(40px,4.15vw,51px)] max-[1239px]:leading-[1.12] max-[1099px]:text-[48px] max-[700px]:text-[32px] max-[700px]:leading-9 max-[700px]:text-balance">
              {HEADLINE.map((word, i) => (
                <Fragment key={word}>
                  {i > 0 && ' '}
                  <span className="inline-block">{word}</span>
                </Fragment>
              ))}
              <s className="hidden" />
            </h1>
            <time
              aria-hidden="true"
              className="absolute right-[26px] bottom-[18px] text-[18px] leading-[22px] text-sage-8-a60 max-[700px]:right-3.5 max-[700px]:bottom-2.5 max-[700px]:text-[13px] max-[700px]:leading-4"
            >
              14:24
            </time>
          </div>
          <p
            data-avoid
            className="mt-8 max-w-none text-[18px] leading-[27px] tracking-[-.198px] text-balance text-white-a82 max-[700px]:-ml-3.5 max-[700px]:mt-6"
          >
            À chaque commande, Hira prévient votre client depuis notre numéro.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 max-[700px]:-ml-3.5">
            <ButtonLink data-avoid variant="hero" size="hero" href={links.register}>
              Essayez Hira 14 jours
            </ButtonLink>
            <ButtonLink data-avoid variant="heroGhost" size="hero" href="#how">
              Voir comment ça marche
            </ButtonLink>
          </div>
          <p
            data-avoid
            className="mt-5 flex items-center gap-2 text-[14px] leading-5 text-white-a82 max-[700px]:-ml-3.5 [&_svg]:size-4 [&_svg]:flex-none [&_svg]:fill-none [&_svg]:stroke-mint-light [&_svg]:stroke-[1.8] [&_svg]:[stroke-linecap:round] [&_svg]:[stroke-linejoin:round]"
          >
            <CheckSmall />
            Meta Tech Provider, sur la Cloud API officielle de WhatsApp
          </p>
        </div>
      </div>
    </section>
  )
}
