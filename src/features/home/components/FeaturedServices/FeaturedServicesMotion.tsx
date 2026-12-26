'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { ENTER, FADE_UP, headingReveal } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

export function FeaturedServicesMotion({ children, ...props }: ComponentPropsWithoutRef<'section'>) {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const { one, all } = motionTargets(root)
    const mm = gsap.matchMedia()

    mm.add(media.motion, () => {
      const stage = one('stage')
      const cards = all('card')
      const inners = all('cardInner')

      headingReveal({
        trigger: one('head'),
        kicker: one('kicker'),
        heading: one('heading'),
        then: [one('lead'), one('button')],
      })

      // Soft background glows drift at different speeds
      all('glow').forEach((glow, i) => {
        gsap.to(glow, {
          yPercent: i % 2 ? -14 : 14,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })

      // Desktop: the arc draws itself while the cards rise into place, centre first
      mm.add('(min-width: 1101px)', () => {
        const arcLine = one('arcLine')
        gsap.set(arcLine, { strokeDasharray: 1, strokeDashoffset: 1 })
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: stage, start: 'top 96%', end: 'top 60%', scrub: 0.3 },
          })
          .to(arcLine, { strokeDashoffset: 0, duration: 1 }, 0)
          .from(
            cards,
            {
              y: 60,
              autoAlpha: 0,
              scale: 0.96,
              duration: 0.6,
              stagger: { each: 0.12, from: 'center' },
              ease: 'power3.out',
            },
            0.1,
          )

        // Subtle parallax: inner cards float a touch slower than outer ones
        inners.forEach((inner, i) => {
          const depth = [-26, -14, 0, 0, -14, -26][i] ?? 0
          gsap.fromTo(
            inner,
            { y: 0 },
            {
              y: depth * -1,
              ease: 'none',
              scrollTrigger: { trigger: stage, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          )
        })
      })

      // Tablet and mobile: simple staggered reveal per card
      mm.add('(max-width: 1100px)', () => {
        cards.forEach(card => {
          gsap.from(card, {
            ...FADE_UP,
            scrollTrigger: { trigger: card, start: ENTER, once: true },
          })
        })
      })
    })
  })

  return (
    <section ref={root} {...props}>
      {children}
    </section>
  )
}
