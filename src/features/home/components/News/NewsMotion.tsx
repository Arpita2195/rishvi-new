'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { CLEAR_REVEAL, headingReveal } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

export function NewsMotion({ children, ...props }: ComponentPropsWithoutRef<'section'>) {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const { one, all } = motionTargets(root)

    // The width condition rebuilds the animations when the layout switches
    gsap.matchMedia().add({ motion: media.motion, desktop: '(min-width: 769px)' }, ({ conditions }) => {
      if (!conditions!.motion) return
      const grid = one('grid')

      headingReveal({
        trigger: one('header'),
        kicker: { target: one('kicker'), y: 14, duration: 0.5 },
        heading: { target: one('heading'), at: 0.08 },
        then: [{ target: one('sub'), y: 14, duration: 0.55, at: 0.22 }],
      })

      gsap.from(Array.from(grid.children), {
        y: 30,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: CLEAR_REVEAL,
        scrollTrigger: { trigger: grid, start: 'top 84%', once: true },
      })

      // Subtle scroll parallax on the illustration in each thumbnail
      all('art').forEach(art => {
        gsap.fromTo(
          art,
          { y: -7 },
          {
            y: 7,
            ease: 'none',
            scrollTrigger: { trigger: grid, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
          },
        )
      })
    })
  })

  return (
    <section ref={root} {...props}>
      {children}
    </section>
  )
}
