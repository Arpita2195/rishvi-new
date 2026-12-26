'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { ENTER, FADE_UP, float, headingReveal } from '@/shared/animation/presets'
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
        kicker: one('kicker'),
        heading: one('heading'),
        then: [one('imageWrap')],
      })

      // Continuous floating of the 3D visual and the small orbs
      gsap.set(one('imageFloat'), { y: 6, rotation: -0.6 })
      float(one('imageFloat'), one('imageWrap'), { y: -10, rotation: 0.8, duration: 3.6 })
      float(one('orbOne'), one('imageWrap'), { y: -14, x: 8, duration: 4.4 })
      float(one('orbTwo'), one('imageWrap'), { y: 12, x: -8, duration: 5.1 })

      const slots = all('slot')
      const cards = all('card')

      // Each card gently rises into place as it enters viewport
      cards.forEach((card, i) => {
        // The end is given as well: the stacking below animates the same card
        gsap.fromTo(
          card,
          { y: FADE_UP.y, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: FADE_UP.duration,
            ease: FADE_UP.ease,
            force3D: false,
            clearProps: 'opacity,visibility',
            scrollTrigger: { trigger: slots[i], start: ENTER, once: true },
          },
        )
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
              scrub: 0.3,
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
