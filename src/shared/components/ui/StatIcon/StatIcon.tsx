import type { SVGProps } from 'react'
import type { StatIconName } from '@/shared/config/stats'

export function StatIcon({ name }: { name: StatIconName }) {
  const common: SVGProps<SVGSVGElement> = {
    width: 52,
    height: 52,
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  }

  if (name === 'projects') {
    return (
      <svg {...common}>
        <path d="M18 33h12M19.5 37.5h9M21.5 41.5h5" />
        <path d="M15.5 28c-2.6-2.2-4.2-5.4-4.2-9 0-6.5 5.3-11.8 11.8-11.8 2.2 0 4.3.6 6.1 1.7" />
        <path d="M29.8 28c1.5-1.3 2.7-3 3.4-4.9" />
        <path d="M18 28v5h12v-5" />
        <circle cx="33.5" cy="14.5" r="4.2" />
        <path d="M33.5 8.5v1.6M33.5 18.9v1.6M27.5 14.5h1.6M37.9 14.5h1.6M29.3 10.3l1.1 1.1M36.6 17.6l1.1 1.1M37.7 10.3l-1.1 1.1M30.4 17.6l-1.1 1.1" />
        <path d="M21.5 22v-5l-2.5-2M26.5 22v-5l2.5-2" />
      </svg>
    )
  }

  if (name === 'specialists') {
    return (
      <svg {...common}>
        <circle cx="24" cy="17.5" r="6.2" />
        <path d="M15.5 18v-1.2a8.5 8.5 0 0 1 17 0V18" />
        <rect x="13" y="16.5" width="3" height="5.5" rx="1.5" />
        <rect x="32" y="16.5" width="3" height="5.5" rx="1.5" />
        <path d="M33.5 22c0 3-2.2 4.5-6 4.5H25" />
        <path d="M12.5 40.5c0-6.2 5.1-10.5 11.5-10.5s11.5 4.3 11.5 10.5" />
        <path d="M24 30v10.5M21.5 34l2.5-4 2.5 4" />
      </svg>
    )
  }

  if (name === 'clients') {
    return (
      <svg {...common}>
        <path d="M24 25.5c-5.2-3.4-8.5-6.6-8.5-10.5a5 5 0 0 1 8.5-3.4A5 5 0 0 1 32.5 15c0 3.9-3.3 7.1-8.5 10.5z" />
        <path d="M24 15.8v4.4M21.8 18h4.4" />
        <path d="M9.5 24.5v11.2c0 1.4.8 2.7 2 3.4l5.8 3.2c1.2.7 2.7.2 3.3-1l1.2-2.4c.5-1 .2-2.2-.7-2.9l-4.6-3.6v-7.9c0-1.1-.9-2-2-2s-2 .9-2 2v5" />
        <path d="M38.5 24.5v11.2c0 1.4-.8 2.7-2 3.4l-5.8 3.2c-1.2.7-2.7.2-3.3-1l-1.2-2.4c-.5-1-.2-2.2.7-2.9l4.6-3.6v-7.9c0-1.1.9-2 2-2s2 .9 2 2v5" />
      </svg>
    )
  }

  if (name === 'industries') {
    return (
      <svg {...common}>
        <path d="M7 40.500V23.500l10 -6.500v6.500l10 -6.500v6.500h4" />
        <path d="M31 23.500l2 -15h4.500l2.500 32H7" />
        <path d="M13 29.500h4M22 29.500h4M13 35h4M22 35h4M31.500 29.500h3.500" />
      </svg>
    )
  }

  return (
    <svg {...common}>
      <path d="M18.5 33.5h11M20 37.8h8M22 41.8h4" />
      <path d="M18.5 33.5v-4.8c-3.5-2.1-5.8-5.9-5.8-10.2 0-6.4 5.1-11.5 11.3-11.5 2.5 0 4.8.8 6.7 2.2" />
      <path d="M29.5 33.5v-4.8c2.9-1.7 5-4.7 5.6-8.2" />
      <path d="M24 7v26.5" />
      <path d="M24 15.5h3.5a2 2 0 1 1 0 4H24" />
      <path d="M29.5 8.5h4.2v3a2 2 0 1 0 0 4v3h4.3v-4.3a2 2 0 1 1 0-4V8.5h-8.5z" />
    </svg>
  )
}
