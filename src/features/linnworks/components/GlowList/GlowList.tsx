'use client'

import { useRef, type ReactNode } from 'react'
import { followMouse } from '@/shared/animation/glow'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'

/** A list of cards with a soft light that follows the mouse (data-motion="card" and "glow"). */
export function GlowList({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLUListElement>(null)

  useGSAP(
    () => {
      const { all } = motionTargets(root)
      gsap.matchMedia().add(`${media.motion} and ${media.finePointer}`, () => followMouse(all('card'), all('glow')))
    },
    { scope: root },
  )

  return (
    <ul ref={root} className={className}>
      {children}
    </ul>
  )
}
