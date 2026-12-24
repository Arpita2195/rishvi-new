'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { CLEAR_REVEAL, headingReveal } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

export function CertificationMotion({ children, ...props }: ComponentPropsWithoutRef<'section'>) {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const { one, all } = motionTargets(root)

    // The width condition rebuilds the animations when the layout switches
    gsap.matchMedia().add({ motion: media.motion, wide: '(min-width: 641px)' }, ({ conditions }) => {
      if (!conditions!.motion) return

      headingReveal({
        trigger: one('header'),
        kicker: { target: one('kicker'), y: 12, duration: 0.5 },
        heading: { target: one('heading'), at: 0.08 },
        then: [{ target: one('sub'), y: 12, duration: 0.55, at: 0.22 }],
      })

      // The first card glides in from the left, the second from the right, with a slight tilt
      const enterX = window.innerWidth < 641 ? 140 : window.innerWidth < 960 ? 220 : 380
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: one('grid'), start: 'top 82%', once: true },
      })

      all('slot').forEach((slot, i) => {
        const fromLeft = i === 0
        timeline.fromTo(
          slot,
          {
            x: fromLeft ? -enterX : enterX,
            y: 28,
            rotation: fromLeft ? -6 : 6,
            scale: 0.94,
            autoAlpha: 0,
          },
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            autoAlpha: 1,
            duration: 0.95,
            ease: 'power3.out',
            clearProps: CLEAR_REVEAL,
          },
          i * 0.14,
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
