'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { followMouse } from '@/shared/animation/glow'
import { gsap, ScrollTrigger, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { CLEAR_REVEAL } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

/** Fades the cards up one after another, row by row, and lets a soft light follow the mouse. */
export function WhyJoinMotion({ children, ...props }: ComponentPropsWithoutRef<'div'>) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const { all } = motionTargets(root)
    const cards = all('card')

    const mm = gsap.matchMedia()
    mm.add(media.motion, () => {
      gsap.set(cards, { autoAlpha: 0, y: 20 })
      ScrollTrigger.batch(cards, {
        start: 'top 88%',
        once: true,
        onEnter: batch =>
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: CLEAR_REVEAL,
          }),
      })
    })
    mm.add(`${media.motion} and ${media.finePointer}`, () => followMouse(cards, all('glow')))
  })

  return (
    <div ref={root} {...props}>
      {children}
    </div>
  )
}
