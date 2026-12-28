'use client'

import { useRef, type ReactNode } from 'react'
import { addParts, HEAD_START, playWhenSeen } from '@/shared/animation/build'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'

/** Builds the scene of each tile once, when the tile scrolls into view. */
export function WhyMosaicMotion({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLUListElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(media.motion, () => {
        motionTargets(root)
          .all('tile')
          .forEach(tile => {
            const timeline = gsap.timeline({ paused: true, defaults: { ease: 'none' } })
            addParts(timeline, tile)
            playWhenSeen(timeline, tile, { from: HEAD_START })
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
