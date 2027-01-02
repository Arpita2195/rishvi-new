'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'

interface StepPathMotionProps {
  className?: string
  /** The steps stand side by side on wide screens. */
  row: boolean
  children: ReactNode
}

/** Draws the line with the scroll. The number of a step lights up when the line reaches it. */
export function StepPathMotion({ className, row, children }: StepPathMotionProps) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const { all, one } = motionTargets(root)
    const line = one('line')
    const steps = all('step')

    gsap.matchMedia().add({ motion: media.motion, wide: '(min-width: 961px)' }, ({ conditions }) => {
      if (!conditions?.motion) return
      const across = row && conditions.wide

      const light = () => {
        const { width, height } = line.getBoundingClientRect()
        const drawn = across ? width : height
        const first = steps[0]
        steps.forEach((step, i) => {
          const place = across ? step.offsetLeft - (first?.offsetLeft ?? 0) : step.offsetTop - (first?.offsetTop ?? 0)
          step.toggleAttribute('data-waiting', i > 0 && drawn < place - 1)
        })
      }
      gsap.from(line, {
        ...(across ? { scaleX: 0, transformOrigin: '0% 50%' } : { scaleY: 0, transformOrigin: '50% 0%' }),
        ease: 'none',
        onUpdate: light,
        scrollTrigger: {
          trigger: root.current,
          start: across ? 'top 82%' : 'top 72%',
          end: across ? 'center 52%' : 'bottom 62%',
          scrub: true,
        },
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
