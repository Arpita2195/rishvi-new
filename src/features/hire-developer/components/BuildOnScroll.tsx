'use client'

import { useRef, type ReactNode } from 'react'
import { addParts } from '@/shared/animation/build'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'

/** Builds the drawing inside it while it scrolls into view. The parts say how; see addParts. */
export function BuildOnScroll({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add(media.motion, () => {
      if (!root.current) return
      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        // clamp: a drawing that is in view when the page opens starts unbuilt
        scrollTrigger: { trigger: root.current, start: 'clamp(top 85%)', end: 'center 52%', scrub: 0.5 },
      })
      addParts(timeline, root.current)
    })
  })

  return (
    <div ref={root} className={className} aria-hidden="true">
      {children}
    </div>
  )
}
