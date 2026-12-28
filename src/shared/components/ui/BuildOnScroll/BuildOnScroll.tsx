'use client'

import { useRef, type ReactNode } from 'react'
import { addParts, HEAD_START, playWhenSeen } from '@/shared/animation/build'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'

/** Builds the drawing inside it once, when it scrolls into view. The parts say how; see addParts. */
export function BuildOnScroll({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add(media.motion, () => {
      if (!root.current) return
      const timeline = gsap.timeline({ paused: true, defaults: { ease: 'none' } })
      addParts(timeline, root.current)
      playWhenSeen(timeline, root.current, { from: HEAD_START, duration: 0.7 })
    })
  })

  return (
    <div ref={root} className={className} aria-hidden="true">
      {children}
    </div>
  )
}
