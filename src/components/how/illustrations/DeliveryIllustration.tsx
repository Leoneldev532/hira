import type { SVGProps } from 'react'
import degrade from '../../../assets/degrade-3.jpg'

/** Illustration de l'étape 3 : dessinée en SVG, elle reste nette à toutes les tailles. */
export function DeliveryIllustration(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 480 520"
      role="img"
      aria-label="Message envoyé depuis le numéro partagé Hira, distribué puis lu, sans compte Meta Business"
      {...props}
    >
      <defs>
        <clipPath id="c3">
          <rect width={480} height={520} rx={12} />
        </clipPath>
        <filter id="s3" x="-20%" y="-30%" width="140%" height="180%">
          <feDropShadow
            dx={0}
            dy={8}
            stdDeviation={11}
            floodColor="var(--color-green-11)"
            floodOpacity={0.16}
          />
        </filter>
      </defs>
      <g clipPath="url(#c3)">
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
        <rect x={116} y={30} width={248} height={40} rx={20} fill="var(--color-white)" filter="url(#s3)" />
        <g transform="translate(140.0 50)" fill="none" stroke="var(--color-brand)" strokeWidth={1.8}>
          <path d="M-8-4H8V8H-8ZM-8-4-5-8H5L8-4M0-8V0" />
        </g>
        <text x={158} y={55.5} fontSize={16} fontWeight={400} fill="var(--color-sage-6)">
          {'Commande #3012 validée'}
        </text>
      </g>
      <rect x={63} y={85} width={354} height={360} rx={15} fill="var(--color-white)" fillOpacity={0.5} />
      <rect x={70} y={92} width={340} height={346} rx={10} fill="var(--color-white)" filter="url(#s3)" />
      <path d="M70 134V102a10 10 0 0 1 10-10H400a10 10 0 0 1 10 10V134Z" fill="var(--color-sage-96)" />
      <path d="M70 134H410M70 390H410" stroke="var(--color-sage-91)" strokeWidth={1.3} />
      <text className="font-mono text-[14px] font-medium" x={92} y={118} fill="var(--color-sage-39)">
        {'NUMÉRO PARTAGÉ'}
      </text>
      <path
        transform="translate(359 113) scale(1)"
        d="M-5.5 0-1.5 4 6-5"
        fill="none"
        stroke="var(--color-green-23)"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        className="font-mono text-[14px] font-medium"
        x={388}
        y={118}
        fill="var(--color-green-23)"
        textAnchor="end"
      >
        {'LU'}
      </text>
      <path
        d="M86 152H384a9 9 0 0 1 9 9V231a9 9 0 0 1-9 9H105a9 9 0 0 1-9-9V170Z"
        fill="var(--color-brand)"
      />
      <text x={112} y={180} fontSize={15.5} fontWeight={400} fill="var(--color-white)">
        {'Votre commande #3012 est'}
      </text>
      <text x={112} y={203} fontSize={15.5} fontWeight={400} fill="var(--color-white)">
        {'confirmée. Merci Awa !'}
      </text>
      <text x={378} y={229} fontSize={14} fontWeight={400} fill="var(--color-white)" textAnchor="end">
        {'14:24'}
      </text>
      <path
        transform="translate(99 267) scale(1)"
        d="M-5.5 0-1.5 4 6-5"
        fill="none"
        stroke="var(--color-green-32)"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text className="font-mono text-[14px] font-medium" x={116} y={272} fill="var(--color-sage-22)">
        {'CRÉÉ'}
      </text>
      <text
        className="font-mono text-[14px] font-medium"
        x={388}
        y={272}
        fill="var(--color-sage-39)"
        textAnchor="end"
      >
        {'14:24:02'}
      </text>
      <path
        transform="translate(99 297) scale(1)"
        d="M-5.5 0-1.5 4 6-5"
        fill="none"
        stroke="var(--color-green-32)"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text className="font-mono text-[14px] font-medium" x={116} y={302} fill="var(--color-sage-22)">
        {'ENVOYÉ'}
      </text>
      <text
        className="font-mono text-[14px] font-medium"
        x={388}
        y={302}
        fill="var(--color-sage-39)"
        textAnchor="end"
      >
        {'14:24:03'}
      </text>
      <path
        transform="translate(99 327) scale(1)"
        d="M-5.5 0-1.5 4 6-5"
        fill="none"
        stroke="var(--color-green-32)"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text className="font-mono text-[14px] font-medium" x={116} y={332} fill="var(--color-sage-22)">
        {'DISTRIBUÉ'}
      </text>
      <text
        className="font-mono text-[14px] font-medium"
        x={388}
        y={332}
        fill="var(--color-sage-39)"
        textAnchor="end"
      >
        {'14:24:04'}
      </text>
      <path
        transform="translate(99 357) scale(1)"
        d="M-5.5 0-1.5 4 6-5"
        fill="none"
        stroke="var(--color-green-32)"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text className="font-mono text-[14px] font-medium" x={116} y={362} fill="var(--color-sage-22)">
        {'LU'}
      </text>
      <text
        className="font-mono text-[14px] font-medium"
        x={388}
        y={362}
        fill="var(--color-sage-39)"
        textAnchor="end"
      >
        {'14:24:31'}
      </text>
      <text className="font-mono text-[14px] font-medium" x={92} y={419} fill="var(--color-sage-39)">
        {'COMPTE META BUSINESS'}
      </text>
      <text
        className="font-mono text-[14px] font-medium"
        x={388}
        y={419}
        fill="var(--color-brand)"
        textAnchor="end"
      >
        {'NON REQUIS'}
      </text>
      <g className="transition-transform duration-350 ease-[cubic-bezier(.2,.8,.3,1)] group-hover:-translate-y-1.5">
        <rect x={142} y={454} width={196} height={40} rx={20} fill="var(--color-white)" filter="url(#s3)" />
        <g transform="translate(166.0 474)" fill="none" stroke="var(--color-brand)" strokeWidth={1.8}>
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
        <text x={184} y={479.5} fontSize={16} fontWeight={400} fill="var(--color-sage-6)">
          {'Awa est prévenue'}
        </text>
      </g>
    </svg>
  )
}
