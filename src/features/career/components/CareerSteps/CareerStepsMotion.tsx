'use client'

import { useRef, type CSSProperties, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'

/** The same width at which the CSS turns the list into a staircase. */
const WIDE = '(min-width: 1200px)'
const NARROW = '(max-width: 1199.98px)'

/** Where the stairs' top is on the screen when they start to rise. */
const START = 0.62
/** Room for the sticky header, in pixels. */
const HEADER = 88

interface Props {
  className?: string
  style?: CSSProperties
  children: ReactNode
}

/** Marks the steps the climber has not reached yet (data-waiting). */
function markWaiting(steps: readonly HTMLElement[], reached: number) {
  steps.forEach((step, i) => step.toggleAttribute('data-waiting', i > reached))
}

/** Scrolling raises the steps one by one while a person climbs them. All text stays visible. */
export function CareerStepsMotion({ className, style, children }: Props) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(`${media.motion} and ${WIDE}`, () => {
        const { all, one } = motionTargets(root)
        const steps = all('step')
        const climber = one('climber')
        const last = steps.length - 1

        const rise = () => parseFloat(getComputedStyle(steps[0]!).marginTop) / last
        const stepX = (i: number) => (i - last) * steps[0]!.offsetWidth
        const stepY = (i: number) => (last - i) * rise()

        // Finish with the floor just above the screen's edge, but never with the flag under the header.
        const scrollLength = () => {
          const screen = window.innerHeight
          const height = root.current?.offsetHeight ?? 0
          return screen * START - Math.max(HEADER, screen * 0.97 - height)
        }

        markWaiting(steps, 0)
        const climb = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: `top ${START * 100}%`,
            end: () => `+=${scrollLength()}`,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
          onUpdate: () => markWaiting(steps, Math.floor(climb.time() + 0.12)),
        })

        // The climber stands on step 0 at time 0 and reaches step i at time i.
        // A set() would only move them there once the climb begins.
        const firstStep = { x: () => stepX(0), y: () => stepY(0) }
        climb.fromTo(climber, firstStep, { ...firstStep, duration: 0.01 }, 0)
        steps.forEach((step, i) => {
          if (i === 0) return
          climb
            .fromTo(step, { y: () => i * rise() }, { y: 0, duration: 0.55, ease: 'power2.inOut' }, i - 1)
            .to(climber, { x: () => stepX(i), duration: 0.5, ease: 'sine.inOut' }, i - 0.55)
            .to(climber, { y: () => stepY(i) - 26, duration: 0.28, ease: 'power2.out' }, i - 0.55)
            .to(climber, { y: () => stepY(i), duration: 0.22, ease: 'power2.in' }, i - 0.27)
        })
        climb.from(
          one('flag'),
          { scaleY: 0, transformOrigin: '50% 100%', duration: 0.35, ease: 'back.out(1.6)' },
          last,
        )

        return () => steps.forEach((step) => step.removeAttribute('data-waiting'))
      })

      mm.add(`${media.motion} and ${NARROW}`, () => {
        const { all, one } = motionTargets(root)
        const steps = all('step')
        const climber = one('climber')
        const path = one('path')
        const container = root.current
        if (!container) return

        const distance = () => container.offsetHeight - climber.getBoundingClientRect().height - 12
        markWaiting(steps, 0)
        const walk = gsap.timeline({
          defaults: { ease: 'none', duration: 1 },
          scrollTrigger: {
            trigger: container,
            start: 'top 55%',
            end: 'bottom 60%',
            scrub: 0.4,
            invalidateOnRefresh: true,
          },
          onUpdate: () => {
            const reachedY = walk.progress() * container.offsetHeight
            markWaiting(steps, steps.findLastIndex((step) => step.offsetTop <= reachedY))
          },
        })
        walk.fromTo(climber, { y: () => -distance() }, { y: 0 }, 0).fromTo(path, { scaleY: 0 }, { scaleY: 1 }, 0)

        return () => steps.forEach((step) => step.removeAttribute('data-waiting'))
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className={className} style={style}>
      {children}
    </div>
  )
}
