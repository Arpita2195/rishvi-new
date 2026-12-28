'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'

/** Scrolling fills the line beside the steps, and lights each step's number when the line gets there. */
export function ConfigureStepsMotion({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(media.motion, () => {
        const { all, one } = motionTargets(root)
        const fill = one('fill')
        const steps = all('step')

        const mark = (progress: number) => {
          const reached = progress * fill.offsetHeight
          steps.forEach(step => step.toggleAttribute('data-waiting', step.offsetTop > reached))
        }

        gsap.fromTo(
          fill,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            onUpdate() {
              mark((this as unknown as gsap.core.Tween).progress())
            },
            scrollTrigger: { trigger: root.current, start: 'top 60%', end: 'bottom 70%', scrub: 0.3 },
          },
        )
        mark(0)

        all('shot').forEach(shot => {
          gsap.fromTo(
            shot,
            { scale: 0.96 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: { trigger: shot, start: 'top 92%', end: 'top 52%', scrub: 0.3 },
            },
          )
        })

        return () => steps.forEach(step => step.removeAttribute('data-waiting'))
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}
