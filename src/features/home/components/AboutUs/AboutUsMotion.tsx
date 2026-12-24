'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { CLEAR_REVEAL, headingReveal } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

export function AboutUsMotion({ children, ...props }: ComponentPropsWithoutRef<'section'>) {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const { one } = motionTargets(root)

    // The width condition rebuilds the animations when the layout switches
    gsap.matchMedia().add({ motion: media.motion, desktop: '(min-width: 769px)' }, ({ conditions }) => {
      if (!conditions!.motion) return

      headingReveal({
        trigger: one('copy'),
        start: 'top 82%',
        kicker: { target: one('kicker'), y: 16, duration: 0.55 },
        heading: { target: one('heading'), at: 0.1 },
        then: [
          { target: one('desc'), y: 16, duration: 0.6, at: 0.24 },
          { target: one('cta'), y: 14, duration: 0.55, at: 0.36 },
        ],
      })

      // Video stage fades in and settles from 1.04 to 1
      gsap.fromTo(
        one('videoReveal'),
        { autoAlpha: 0, scale: 1.04 },
        {
          autoAlpha: 1,
          scale: 1,
          duration: 1.05,
          ease: 'power2.out',
          clearProps: CLEAR_REVEAL,
          scrollTrigger: { trigger: one('videoReveal'), start: 'top 84%', once: true },
        },
      )

      // Very subtle scroll parallax on the media inside the shape
      gsap.fromTo(
        one('videoParallax'),
        { yPercent: -3, scale: 1.05 },
        {
          yPercent: 3,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
        },
      )
    })
  })

  return (
    <section ref={root} {...props}>
      {children}
    </section>
  )
}
