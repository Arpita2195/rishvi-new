'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { CLEAR_REVEAL, ENTER, headingReveal } from '@/shared/animation/presets'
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
        kicker: one('kicker'),
        heading: one('heading'),
        then: [one('desc'), one('cta')],
      })

      gsap.from(one('videoReveal'), {
        autoAlpha: 0,
        scale: 1.02,
        duration: 0.5,
        ease: 'power2.out',
        clearProps: CLEAR_REVEAL,
        scrollTrigger: { trigger: one('videoReveal'), start: ENTER, once: true },
      })

      // Very subtle scroll parallax on the media inside the shape
      gsap.fromTo(
        one('videoParallax'),
        { yPercent: -3, scale: 1.05 },
        {
          yPercent: 3,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 0.3 },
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
