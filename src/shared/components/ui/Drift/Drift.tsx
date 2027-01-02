'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'

/**
 * Moves what is inside a little with the scroll: from `distance` pixels below its place to as far
 * above. Pictures with different distances seem to lie at different depths.
 */
export function Drift({ distance, className, children }: { distance: number; className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add(media.motion, () => {
      gsap.fromTo(
        root.current,
        { y: distance },
        {
          y: -distance,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    })
  })

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}
