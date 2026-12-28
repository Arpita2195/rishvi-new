'use client'

import { useRef, type ReactNode } from 'react'
import { addParts } from '@/shared/animation/build'
import { gsap, ScrollTrigger, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { ENTER } from '@/shared/animation/presets'

/**
 * Builds the drawing inside it once, by itself, as soon as it is on screen.
 * The parts say how they come in; see addParts.
 */
export function BuildOnEnter({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add(media.motion, () => {
      if (!root.current) return
      const drawing = root.current
      const timeline = gsap.timeline({
        paused: true,
        defaults: { ease: 'power2.out' },
        // The lines of the finished drawing keep flowing (RuleScene.module.css)
        onComplete: () => drawing.toggleAttribute('data-built', true),
      })
      addParts(timeline, drawing)
      // The parts are timed in short units; this makes the whole drawing take about two seconds
      timeline.timeScale(0.55)
      // The trigger only starts it: a timeline tied to the trigger stops half way when the page
      // is measured again while it plays
      ScrollTrigger.create({ trigger: drawing, start: ENTER, once: true, onEnter: () => timeline.play() })

      return () => drawing.removeAttribute('data-built')
    })
  })

  return (
    <div ref={root} aria-hidden="true">
      {children}
    </div>
  )
}
