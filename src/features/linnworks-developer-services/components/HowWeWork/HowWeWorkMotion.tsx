'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { motionTargets } from '@/shared/animation/targets'

/** Same as in HowWeWork.module.css. */
const HELD =
  '(min-width: 1200px) and (min-height: 740px) and (prefers-reduced-motion: no-preference) and (scripting: enabled)'

/** Scroll left at the end, so the finished picture can be seen before the page moves on. */
const REST = 180

/** How a part of a drawing looks before it is built, by its data-build name. */
const unbuilt: Record<string, gsap.TweenVars> = {
  fade: { autoAlpha: 0 },
  pop: { autoAlpha: 0, scale: 0.7, transformOrigin: '50% 50%' },
  draw: { strokeDasharray: '1 2', strokeDashoffset: 1 },
  growX: { scaleX: 0, transformOrigin: '0% 50%' },
}

/** data-build="slide" comes from data-from="x,y". */
function startOf({ dataset }: SVGElement): gsap.TweenVars {
  if (dataset.build !== 'slide') return unbuilt[dataset.build ?? 'fade']
  const [x, y] = (dataset.from ?? '0,0').split(',').map(Number)
  return { x, y, autoAlpha: dataset.solid === undefined ? 0 : 1 }
}

/** While the section is held, scrolling builds one drawing after another: one unit of time per step. */
export function HowWeWorkMotion({ children, ...props }: ComponentPropsWithoutRef<'div'>) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const { all, one } = motionTargets(root)
    const steps = all('step')
    const drawings = all('drawing')
    const stage = one('stage')

    gsap.matchMedia().add(HELD, () => {
      const mark = (now: number) => {
        const current = Math.min(steps.length - 1, Math.floor(now + 0.05))
        steps.forEach((step, i) => {
          step.toggleAttribute('data-current', i === current)
          step.toggleAttribute('data-done', i < current)
        })
      }

      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        onUpdate: () => mark(timeline.time()),
        scrollTrigger: {
          trigger: root.current,
          start: 'top 60%',
          end: () => `bottom ${parseFloat(getComputedStyle(stage).top) + stage.offsetHeight + REST}px`,
          scrub: 0.4,
        },
      })

      drawings.forEach((drawing, i) => {
        if (i > 0) {
          timeline
            .to(drawings[i - 1], { autoAlpha: 0, duration: 0.1 }, i - 0.1)
            .fromTo(drawing, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.08 }, i - 0.05)
        }
        const parts = [...drawing.querySelectorAll<SVGElement>('[data-build]')]
        parts.forEach((part, k) => {
          const at = i + (0.56 * k) / parts.length
          // data-long: grows during the whole step
          if (part.dataset.long === undefined) {
            timeline.from(part, { ...startOf(part), duration: 0.16, ease: 'power1.out' }, at)
          } else {
            timeline.from(part, { ...startOf(part), duration: 0.72 }, i)
          }
        })
      })
      all('line').forEach((line, i) => timeline.to(line, { scaleY: 1, duration: 1 }, i))
      // The last picture stays for the rest of its time
      timeline.set({}, {}, steps.length)
      mark(0)

      return () => steps.forEach(step => ['data-current', 'data-done'].forEach(a => step.removeAttribute(a)))
    })
  })

  return (
    <div ref={root} {...props}>
      {children}
    </div>
  )
}
