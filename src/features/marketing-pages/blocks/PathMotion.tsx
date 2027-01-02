'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'

/** Draws the line of a timeline with the scroll. A date lights up when the line reaches it. */
export function PathMotion({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const { all } = motionTargets(root)
    const stops = all('stop')

    gsap.matchMedia().add({ motion: media.motion, wide: '(min-width: 961px)' }, ({ conditions }) => {
      if (!conditions?.motion) return
      const light = () => {
        const reached = timeline.progress() * (stops.length - 1) + 0.05
        stops.forEach((stop, i) => stop.toggleAttribute('data-waiting', reached < i))
      }
      const timeline = gsap.timeline({
        defaults: { ease: 'none', duration: 1 },
        onUpdate: light,
        scrollTrigger: {
          trigger: root.current,
          start: conditions.wide ? 'top 84%' : 'top 72%',
          end: conditions.wide ? 'center 56%' : 'bottom 66%',
          scrub: true,
        },
      })
      // The timeline lasts as long without a line, so the dates still light up one by one
      timeline.set({}, {}, 1)
      const line = all('line')
      // Across on wide screens, else downwards
      if (line.length) timeline.fromTo(line, conditions.wide ? { scaleX: 0 } : { scaleY: 0 }, { scaleX: 1, scaleY: 1 }, 0)
      light()
      return () => stops.forEach(stop => stop.removeAttribute('data-waiting'))
    })
  })

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}
