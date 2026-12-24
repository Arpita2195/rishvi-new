'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { splitLines } from '@/shared/animation/presets'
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

      // Heading block: masked line reveal
      const split = splitLines(one('heading'))
      gsap
        .timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: { trigger: one('head'), start: 'top 88%', once: true },
          onComplete: () => split.revert(),
        })
        .from(one('kicker'), { y: 16, autoAlpha: 0, duration: 0.55, clearProps: 'all' }, 0)
        .from(split.lines, { yPercent: 105, duration: 0.85, stagger: 0.1 }, 0.08)
        .from(one('lead'), { y: 18, autoAlpha: 0, duration: 0.6, clearProps: 'all' }, 0.3)
        .from(one('button'), { y: 18, autoAlpha: 0, duration: 0.6, clearProps: 'all' }, 0.42)

      // Soft background glows drift at different speeds
      all('glow').forEach((glow, i) => {
        gsap.to(glow, {
          yPercent: i % 2 ? -25 : 25,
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
            scrollTrigger: { trigger: stage, start: 'top 85%', end: 'top 25%', scrub: 0.8 },
          })
          .to(arcLine, { strokeDashoffset: 0, duration: 1 }, 0)
          .from(
            cards,
            {
              y: 160,
              autoAlpha: 0,
              scale: 0.88,
              rotate: (i: number) => (i < 3 ? -4 : 4),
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
            y: 50,
            autoAlpha: 0,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'all',
            scrollTrigger: { trigger: card, start: 'top 90%', once: true },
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
