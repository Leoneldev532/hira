import type { SVGProps } from 'react'
import degrade from '../../../assets/degrade-1.jpg'

/** Illustration de l'étape 1 : dessinée en SVG, elle reste nette à toutes les tailles. */
export function AccountIllustration(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 480 520"
      role="img"
      aria-label="Portail ouvert après confirmation de l’e-mail : clé API créée, essai de 14 jours, carte bancaire non requise"
      {...props}
    >
      <defs>
        <clipPath id="c1">
          <rect width={480} height={520} rx={12} />
        </clipPath>
        <filter id="s1" x="-20%" y="-30%" width="140%" height="180%">
          <feDropShadow
            dx={0}
            dy={8}
            stdDeviation={11}
            floodColor="var(--color-green-11)"
            floodOpacity={0.16}
          />
        </filter>
      </defs>
      <g clipPath="url(#c1)">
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
      <g className="transition-transform duration-350 ease-[cubic-bezier(.2,.8,.3,1)] group-hover:-translate-y-1.5">
        <rect x={121} y={30} width={238} height={40} rx={20} fill="var(--color-white)" filter="url(#s1)" />
        <g transform="translate(145.0 50)" fill="none" stroke="var(--color-brand)" strokeWidth={1.8}>
          <path d="M-8.5-6H8.5V6H-8.5ZM-8.5-6 0 1 8.5-6" />
        </g>
        <text x={163} y={55.5} fontSize={16} fontWeight={400} fill="var(--color-sage-6)">
          {'Confirmez votre e-mail'}
        </text>
      </g>
      <g className="transition-transform duration-350 ease-[cubic-bezier(.2,.8,.3,1)] group-hover:-translate-y-1.5">
        <rect x={147} y={80} width={186} height={40} rx={20} fill="var(--color-white)" filter="url(#s1)" />
        <g transform="translate(171.0 100)" fill="none" stroke="var(--color-brand)" strokeWidth={1.8}>
          <path
            transform="translate(0 0) scale(1)"
            d="M-5.5 0-1.5 4 6-5"
            fill="none"
            stroke="var(--color-brand)"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <text x={189} y={105.5} fontSize={16} fontWeight={400} fill="var(--color-sage-6)">
          {'E-mail confirmé'}
        </text>
      </g>
      <rect x={63} y={133} width={354} height={362} rx={15} fill="var(--color-white)" fillOpacity={0.5} />
      <rect x={70} y={140} width={340} height={348} rx={10} fill="var(--color-white)" filter="url(#s1)" />
      <g transform="translate(92 158) scale(0.17699115044247787) translate(0 93)">
        <use href="#hm" />
      </g>
      <text className="font-mono text-[14px] font-medium" x={120} y={173} fill="var(--color-sage-39)">
        {'portail / awa'}
      </text>
      <text x={92} y={212} fontSize={22} fontWeight={500} fill="var(--color-sage-6)">
        {'Votre portail est ouvert'}
      </text>
      <text x={92} y={236} fontSize={16} fontWeight={400} fill="var(--color-sage-39)">
        L'essai commence aujourd'hui.
      </text>
      <path d="M92 252H388" stroke="var(--color-sage-91)" strokeWidth={1.3} />
      <text x={92} y={280} fontSize={17} fontWeight={400} fill="var(--color-sage-6)">
        {'Essai'}
      </text>
      <text x={388} y={280} fontSize={17} fontWeight={500} fill="var(--color-sage-6)" textAnchor="end">
        {'14 jours'}
      </text>
      <rect x={92} y={290} width={18.4} height={8} rx={2} fill="var(--color-mint)" />
      <rect x={113.35} y={290} width={18.4} height={8} rx={2} fill="var(--color-green-78)" />
      <rect x={134.7} y={290} width={18.4} height={8} rx={2} fill="var(--color-green-78)" />
      <rect x={156.05} y={290} width={18.4} height={8} rx={2} fill="var(--color-green-78)" />
      <rect x={177.4} y={290} width={18.4} height={8} rx={2} fill="var(--color-green-78)" />
      <rect x={198.75} y={290} width={18.4} height={8} rx={2} fill="var(--color-green-78)" />
      <rect x={220.10000000000002} y={290} width={18.4} height={8} rx={2} fill="var(--color-green-78)" />
      <rect x={241.45000000000002} y={290} width={18.4} height={8} rx={2} fill="var(--color-green-78)" />
      <rect x={262.8} y={290} width={18.4} height={8} rx={2} fill="var(--color-green-78)" />
      <rect x={284.15} y={290} width={18.4} height={8} rx={2} fill="var(--color-green-78)" />
      <rect x={305.5} y={290} width={18.4} height={8} rx={2} fill="var(--color-green-78)" />
      <rect x={326.85} y={290} width={18.4} height={8} rx={2} fill="var(--color-green-78)" />
      <rect x={348.20000000000005} y={290} width={18.4} height={8} rx={2} fill="var(--color-green-78)" />
      <rect x={369.55} y={290} width={18.4} height={8} rx={2} fill="var(--color-green-78)" />
      <path d="M92 314H388" stroke="var(--color-sage-91)" strokeWidth={1.3} />
      <text x={92} y={341} fontSize={17} fontWeight={400} fill="var(--color-sage-6)">
        {'Clé API'}
      </text>
      <text
        className="font-mono text-[14px] font-medium"
        x={388}
        y={341}
        fill="var(--color-sage-6)"
        textAnchor="end"
      >
        {'pk_live_••••'}
      </text>
      <path d="M92 356H388" stroke="var(--color-sage-91)" strokeWidth={1.3} />
      <text x={92} y={383} fontSize={17} fontWeight={400} fill="var(--color-sage-6)">
        {'Carte bancaire'}
      </text>
      <text x={388} y={383} fontSize={17} fontWeight={500} fill="var(--color-brand)" textAnchor="end">
        {'Non requise'}
      </text>
      <rect x={92} y={402} width={296} height={66} rx={6} fill="var(--color-green-92)" />
      <text x={106} y={429} fontSize={15} fontWeight={500} fill="var(--color-brand)">
        {'Bon à savoir'}
      </text>
      <text x={106} y={451} fontSize={15} fontWeight={400} fill="var(--color-sage-22)">
        {'Aucun compte Meta Business à créer.'}
      </text>
    </svg>
  )
}
