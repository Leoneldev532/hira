import { Fragment, useRef } from 'react'
import { links } from '../../data/links'
import { useHeroSignal } from '../../hooks/useHeroSignal'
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
    <section id="hero" ref={hero}>
      <canvas id="sig" ref={canvas} aria-hidden="true" />
      <div className="w hg">
        <picture style={{ display: 'contents' }}>
          <source media="(max-width:700px)" srcSet={handMobile} />
          <img
            className="hnd"
            id="hnd"
            ref={handImage}
            src={hand}
            width={1400}
            height={794}
            alt="Une main tient un téléphone"
            fetchPriority="high"
          />
        </picture>
        <div className="say">
          <div className="big" id="big" ref={headline}>
            <h1>
              {HEADLINE.map((word, i) => (
                <Fragment key={word}>
                  {i > 0 && ' '}
                  <span className="w3">{word}</span>
                </Fragment>
              ))}
              <s />
            </h1>
            <time aria-hidden="true">14:24</time>
          </div>
          <p className="what">À chaque commande, Hira prévient votre client depuis notre numéro.</p>
          <div className="acts">
            <a className="btn" href={links.register}>
              Essayez Hira 14 jours
            </a>
            <a className="btn l" href="#how">
              Voir comment ça marche
            </a>
          </div>
          <p className="ofc">
            <CheckSmall />
            Meta Tech Provider, sur la Cloud API officielle de WhatsApp
          </p>
        </div>
      </div>
    </section>
  )
}
