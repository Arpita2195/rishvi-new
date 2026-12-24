'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { CLEAR_REVEAL, float, headingReveal } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

export function FaqMotion({ children, ...props }: ComponentPropsWithoutRef<'section'>) {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const { one, all } = motionTargets(root)

    // The width condition rebuilds the animations when the layout switches
    gsap.matchMedia().add({ motion: media.motion, stackable: '(min-width: 641px)' }, ({ conditions }) => {
      if (!conditions!.motion) return

      headingReveal({
        trigger: one('intro'),
        kicker: { target: one('kicker'), y: 14, duration: 0.55 },
        heading: { target: one('heading'), at: 0.1 },
      }).from(
        one('imageWrap'),
        { y: 24, scale: 0.94, autoAlpha: 0, duration: 0.85, clearProps: CLEAR_REVEAL },
        0.2,
      )

      // Continuous floating of the 3D visual and the small orbs
      gsap.set(one('imageFloat'), { y: 6, rotation: -0.6 })
      float(one('imageFloat'), { y: -10, rotation: 0.8, duration: 3.6 })
      float(one('orbOne'), { y: -14, x: 8, duration: 4.4 })
      float(one('orbTwo'), { y: 12, x: -8, duration: 5.1 })

      const slots = all('slot')
      const cards = all('card')

      // Each card gently rises into place as it enters viewport
      cards.forEach((card, i) => {
        gsap.from(card, {
          y: 36,
          autoAlpha: 0,
          duration: 0.7,
          ease: 'power3.out',
          force3D: false,
          clearProps: 'opacity,visibility',
          scrollTrigger: {
            trigger: slots[i],
            start: 'top 88%',
            once: true,
          },
        })
      })

      // Reference-style stacked depth: as each later card slides over earlier cards,
      // previous cards subtly scale back while keeping their top edge peeking out
      cards.forEach((card, i) => {
        const laterCount = cards.length - 1 - i
        if (laterCount <= 0) return

        const targetScale = 1 - laterCount * 0.02
        const nextSlot = slots[i + 1]
        const lastSlot = slots[slots.length - 1]

        gsap.fromTo(
          card,
          { scale: 1 },
          {
            scale: targetScale,
            ease: 'none',
            force3D: false,
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: nextSlot,
              start: 'top 85%',
              endTrigger: lastSlot,
              end: 'top 160px',
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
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
