'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { ENTER, FADE_UP, introReveal } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

export function NewsMotion({ children, ...props }: ComponentPropsWithoutRef<'section'>) {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const { one } = motionTargets(root)

    // The width condition rebuilds the animations when the layout switches
    gsap.matchMedia().add({ motion: media.motion, desktop: '(min-width: 769px)' }, ({ conditions }) => {
      if (!conditions!.motion) return
      const grid = one('grid')

      introReveal(one('intro'))

      gsap.from(Array.from(grid.children), {
        ...FADE_UP,
        stagger: 0.05,
        scrollTrigger: { trigger: grid, start: ENTER, once: true },
      })
    })
  })

  return (
    <section ref={root} {...props}>
      {children}
    </section>
  )
}
