'use client'

import { useRef, type ReactNode } from 'react'
import { addParts, HEAD_START } from '@/shared/animation/build'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'

/** Builds the drawing inside it while it scrolls into view. The parts say how; see addParts. */
export function BuildOnScroll({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add(media.motion, () => {
      if (!root.current) return
      const timeline = gsap.timeline({ paused: true, defaults: { ease: 'none' } })
      addParts(timeline, root.current)
      gsap.fromTo(
        timeline,
        { progress: HEAD_START },
        {
          progress: 1,
          ease: 'none',
          // Complete while the card is still in the lower part of the screen, before its text is read
          scrollTrigger: { trigger: root.current, start: 'clamp(top 98%)', end: 'center 70%', scrub: 0.3 },
        },
      )
    })
  })

  return (
    <div ref={root} className={className} aria-hidden="true">
      {children}
    </div>
  )
}
