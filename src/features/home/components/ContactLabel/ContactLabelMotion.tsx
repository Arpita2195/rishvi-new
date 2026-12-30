'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { introReveal } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

/** The label is put on the parcel; then it is stamped. */
export function ContactLabelMotion({ children, ...props }: ComponentPropsWithoutRef<'section'>) {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const { one } = motionTargets(root)
    gsap.matchMedia().add(media.motion, () => {
      introReveal(one('intro'))
      gsap
        .timeline({ scrollTrigger: { trigger: one('label'), start: 'top 82%', once: true } })
        .from(one('label'), { y: -26, rotation: -2.5, scale: 1.04, duration: 0.7, ease: 'power3.out', clearProps: 'transform' })
        .from(one('stamp'), { scale: 1.9, opacity: 0, duration: 0.35, ease: 'power3.in', clearProps: 'transform,opacity' }, '-=0.1')
    })
  })

  return (
    <section ref={root} {...props}>
      {children}
    </section>
  )
}
