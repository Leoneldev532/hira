import type { SVGProps } from 'react'
import degrade from '../../../assets/degrade-2.jpg'

/** Illustration de l'étape 2 : dessinée en SVG, elle reste nette à toutes les tailles. */
export function MessagesIllustration(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 480 520"
      role="img"
      aria-label="Quatre messages prêts, commande confirmée sélectionnée avec son texte"
      {...props}
    >
      <defs>
        <clipPath id="c2">
          <rect width={480} height={520} rx={12} />
        </clipPath>
        <filter id="s2" x="-20%" y="-30%" width="140%" height="180%">
          <feDropShadow
            dx={0}
            dy={8}
            stdDeviation={11}
            floodColor="var(--color-green-11)"
            floodOpacity={0.16}
          />
        </filter>
      </defs>
      <g clipPath="url(#c2)">
        <image href={degrade} width={480} height={520} preserveAspectRatio="none" />
      </g>
      <rect
        x={0.5}
        y={0.5}
        width={479}
        height={519}
        rx={11.5}
        fill="none"
        stroke="var(--color-brand)"
        strokeOpacity={0.14}
      />
      <rect x={63} y={25} width={354} height={420} rx={15} fill="var(--color-white)" fillOpacity={0.5} />
      <rect x={70} y={32} width={340} height={406} rx={10} fill="var(--color-white)" filter="url(#s2)" />
      <text x={92} y={70} fontSize={22} fontWeight={500} fill="var(--color-sage-6)">
        {'Quatre messages prêts'}
      </text>
      <text x={92} y={94} fontSize={16} fontWeight={400} fill="var(--color-sage-39)">
        {'Choisissez, le texte est déjà écrit.'}
      </text>
      <rect x={86} y={112} width={308} height={48} rx={6} fill="var(--color-brand)" />
      <g transform="translate(112 136)" fill="none" stroke="var(--color-brand)" strokeWidth={1.7}>
        <path
          transform="translate(0 0) scale(1.1)"
          d="M-5.5 0-1.5 4 6-5"
          fill="none"
          stroke="var(--color-white)"
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <text x={134} y={142} fontSize={17} fontWeight={500} fill="var(--color-white)">
        {'Commande confirmée'}
      </text>
      <circle cx={372} cy={136} r={8} fill="var(--color-white)" />
      <circle cx={372} cy={136} r={4} fill="var(--color-brand)" />
      <rect x={86} y={168} width={308} height={48} rx={6} fill="var(--color-sage-96)" />
      <g transform="translate(112 192)" fill="none" stroke="var(--color-brand)" strokeWidth={1.7}>
        <path d="M-8-4H8V8H-8ZM-8-4-5-8H5L8-4M0-8V0" />
      </g>
      <text x={134} y={198} fontSize={17} fontWeight={400} fill="var(--color-sage-17)">
        {'Commande préparée'}
      </text>
      <circle cx={372} cy={192} r={8} fill="none" stroke="var(--color-sage-75)" strokeWidth={1.5} />
      <rect x={86} y={224} width={308} height={48} rx={6} fill="var(--color-sage-96)" />
      <g transform="translate(112 248)" fill="none" stroke="var(--color-brand)" strokeWidth={1.7}>
        <path d="M0 9C-5 4-7 1-7-3a7 7 0 0 1 14 0c0 4-2 7-7 12Z" />
        <circle cy={-3} r={2} />
      </g>
      <text x={134} y={254} fontSize={17} fontWeight={400} fill="var(--color-sage-17)">
        {'Commande livrée'}
      </text>
      <circle cx={372} cy={248} r={8} fill="none" stroke="var(--color-sage-75)" strokeWidth={1.5} />
      <rect x={86} y={280} width={308} height={48} rx={6} fill="var(--color-sage-96)" />
      <g transform="translate(112 304)" fill="none" stroke="var(--color-brand)" strokeWidth={1.7}>
        <path d="M-9-6H9V6H-9Z" />
        <circle r={2.6} />
      </g>
      <text x={134} y={310} fontSize={17} fontWeight={400} fill="var(--color-sage-17)">
        {'Paiement reçu'}
      </text>
      <circle cx={372} cy={304} r={8} fill="none" stroke="var(--color-sage-75)" strokeWidth={1.5} />
      <path
        d="M86 342H386a8 8 0 0 1 8 8V388a8 8 0 0 1-8 8H104a8 8 0 0 1-8-8V358Z"
        fill="var(--color-brand-tint)"
      />
      <text x={110} y={374} fontSize={15} fontWeight={400} fill="var(--color-green-13)">
        {'Votre commande #3012 est confirmée.'}
      </text>
      <g className="transition-transform duration-350 ease-[cubic-bezier(.2,.8,.3,1)] group-hover:-translate-y-1.5">
        <rect x={94} y={416} width={292} height={72} rx={10} fill="var(--color-white)" filter="url(#s2)" />
        <circle cx={126} cy={452} r={16} fill="var(--color-brand-tint)" />
        <path
          transform="translate(126 452) scale(1.1)"
          d="M-5.5 0-1.5 4 6-5"
          fill="none"
          stroke="var(--color-brand)"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x={156} y={447} fontSize={17} fontWeight={500} fill="var(--color-sage-6)">
          {'Texte prêt'}
        </text>
        <text x={156} y={469} fontSize={15} fontWeight={400} fill="var(--color-sage-39)">
          {'Il ne reste qu’à l’envoyer.'}
        </text>
      </g>
    </svg>
  )
}
