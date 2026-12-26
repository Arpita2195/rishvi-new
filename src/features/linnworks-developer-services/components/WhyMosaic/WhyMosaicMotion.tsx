'use client'

import { useRef, type ReactNode } from 'react'
import { addParts } from '@/shared/animation/build'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'

/** Builds the scene of each tile while the tile scrolls into view, and back again. */
export function WhyMosaicMotion({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLUListElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(media.motion, () => {
        motionTargets(root)
          .all('tile')
          .forEach(tile => {
            const timeline = gsap.timeline({
              defaults: { ease: 'none' },
              scrollTrigger: { trigger: tile, start: 'top 82%', end: 'top 30%', scrub: 0.5 },
            })
            addParts(timeline, tile)
          })
      })
    },
    { scope: root },
  )

  return (
    <ul ref={root} className={className}>
      {children}
    </ul>
  )
}
