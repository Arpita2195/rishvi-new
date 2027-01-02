'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { CLEAR_REVEAL, ENTER, introReveal } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

export function AboutUsMotion({ children, ...props }: ComponentPropsWithoutRef<'section'>) {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const { one } = motionTargets(root)

    gsap.matchMedia().add({ motion: media.motion }, ({ conditions }) => {
      if (!conditions!.motion) return

      introReveal(one('intro'), [one('cta')])

      const orbit = one('orbitStage')
      if (orbit) {
        gsap.from(orbit, {
          opacity: 0,
          scale: 0.94,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: CLEAR_REVEAL,
          scrollTrigger: { trigger: orbit, start: ENTER, once: true },
        })

        // Keep orbital CSS animations paused offscreen so load and scrolling elsewhere stay light
        ScrollTrigger.create({
          trigger: orbit,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: ({ isActive }) => {
            orbit.dataset.active = isActive ? 'true' : 'false'
          },
        })
      }
    })
  })

  return (
    <section ref={root} {...props}>
      {children}
    </section>
  )
}
