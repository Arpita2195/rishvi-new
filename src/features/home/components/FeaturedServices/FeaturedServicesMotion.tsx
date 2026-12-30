'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { ENTER, FADE_UP, introReveal } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

export function FeaturedServicesMotion({ children, ...props }: ComponentPropsWithoutRef<'section'>) {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const { one, all } = motionTargets(root)
    const mm = gsap.matchMedia()

    mm.add(media.motion, () => {
      introReveal(one('intro'), [one('button')])

      // Soft background glows drift at different speeds
      all('glow').forEach((glow, i) => {
        gsap.to(glow, {
          yPercent: i % 2 ? -14 : 14,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })

      // One row after the other
      ScrollTrigger.batch(all('card'), {
        start: ENTER,
        once: true,
        onEnter: cards => gsap.fromTo(cards, { y: 40, opacity: 0 }, { ...FADE_UP, y: 0, opacity: 1, duration: 0.6, stagger: 0.09 }),
      })
    })
  })

  return (
    <section ref={root} {...props}>
      {children}
    </section>
  )
}
