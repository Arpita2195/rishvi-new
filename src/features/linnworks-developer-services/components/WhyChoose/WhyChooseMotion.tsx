'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { CLEAR_REVEAL } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

/** Fades the cards up one after another; each icon then draws itself once. */
export function WhyChooseMotion({ children, ...props }: ComponentPropsWithoutRef<'div'>) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const cards = motionTargets(root).all('card')
    const strokesOf = (card: Element) => [...card.querySelectorAll<SVGGeometryElement>('svg > *')]

    gsap.matchMedia().add(media.motion, () => {
      gsap.set(cards, { autoAlpha: 0, y: 20 })
      cards.forEach(card =>
        strokesOf(card).forEach(line => {
          const length = line.getTotalLength()
          gsap.set(line, { strokeDasharray: length, strokeDashoffset: length })
        }),
      )

      ScrollTrigger.batch(cards, {
        start: 'top 86%',
        once: true,
        onEnter: batch =>
          batch.forEach((card, i) => {
            const delay = i * 0.1
            gsap.to(card, {
              autoAlpha: 1,
              y: 0,
              duration: 0.6,
              delay,
              ease: 'power3.out',
              clearProps: CLEAR_REVEAL,
            })
            gsap.to(strokesOf(card), {
              strokeDashoffset: 0,
              duration: 1.1,
              delay: delay + 0.25,
              stagger: 0.08,
              ease: 'power2.inOut',
              clearProps: 'strokeDasharray,strokeDashoffset',
            })
          }),
      })
    })
  })

  return (
    <div ref={root} {...props}>
      {children}
    </div>
  )
}
