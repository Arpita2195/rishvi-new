'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { ENTER, FADE_UP, float, introReveal } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

export function FaqMotion({ children, ...props }: Readonly<ComponentPropsWithoutRef<'section'>>) {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const { one, all } = motionTargets(root)

    gsap.matchMedia().add({ motion: media.motion, desktop: '(min-width: 769px) and (pointer: fine)' }, ({ conditions }) => {
      if (!conditions!.motion) return

      introReveal(one('intro'), [one('imageWrap')])

      // Continuous floating runs only on desktop fine-pointer devices to keep mobile scrolling light
      if (conditions!.desktop) {
        gsap.set(one('imageFloat'), { y: 6, rotation: -0.6 })
        float(one('imageFloat'), one('imageWrap'), { y: -10, rotation: 0.8, duration: 3.6 })
        float(one('orbOne'), one('imageWrap'), { y: -14, x: 8, duration: 4.4 })
        float(one('orbTwo'), one('imageWrap'), { y: 12, x: -8, duration: 5.1 })
      }

      const slots = all('slot')
      const cards = all('card')

      // Each card gently rises into place as it enters viewport
      cards.forEach((card, i) => {
        // The end is given as well: the stacking below animates the same card
        gsap.fromTo(
          card,
          { y: FADE_UP.y, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: FADE_UP.duration,
            ease: FADE_UP.ease,
            clearProps: 'opacity',
            scrollTrigger: { trigger: slots[i], start: ENTER, once: true },
          },
        )
      })

      // Desktop stacked depth: skip continuous scrub scaling on touch/mobile phones
      if (conditions!.desktop) {
        cards.forEach((card, i) => {
          const laterCount = cards.length - 1 - i
          if (laterCount <= 0) return

          const targetScale = 1 - laterCount * 0.02
          const nextSlot = slots[i + 1]
          const lastSlot = slots.at(-1)

          gsap.fromTo(
            card,
            { scale: 1 },
            {
              scale: targetScale,
              ease: 'none',
              force3D: true,
              transformOrigin: 'top center',
              scrollTrigger: {
                trigger: nextSlot,
                start: 'top 85%',
                endTrigger: lastSlot,
                end: 'top 160px',
                scrub: true,
              },
            },
          )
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
