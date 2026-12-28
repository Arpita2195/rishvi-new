'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'

/** Draws the line with the scroll. The number of a step lights up when the line reaches it. */
export function StepsMotion({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const { all, one } = motionTargets(root)
    const line = one('line')
    const steps = all('step')

    gsap.matchMedia().add(media.motion, () => {
      const light = () => {
        const { height } = line.getBoundingClientRect()
        const full = line.offsetHeight
        const start = steps[0]?.offsetTop ?? 0
        steps.forEach((step, i) =>
          step.toggleAttribute('data-waiting', i > 0 && height < Math.min(step.offsetTop - start, full) - 1),
        )
      }
      gsap.from(line, {
        scaleY: 0,
        transformOrigin: '50% 0%',
        ease: 'none',
        onUpdate: light,
        scrollTrigger: { trigger: root.current, start: 'top 72%', end: 'bottom 62%', scrub: 0.3 },
      })
      light()
      return () => steps.forEach(step => step.removeAttribute('data-waiting'))
    })
  })

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}
