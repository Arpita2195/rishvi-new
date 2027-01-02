'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { CLEAR_REVEAL, ENTER, introReveal } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

export function AboutUsMotion({ children, ...props }: ComponentPropsWithoutRef<'section'>) {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const { one } = motionTargets(root)

    gsap.matchMedia().add(media.motion, () => {
      introReveal(one('intro'), [one('cta')])

      gsap.from(one('videoReveal'), {
        opacity: 0,
        scale: 1.02,
        duration: 0.5,
        ease: 'power2.out',
        clearProps: CLEAR_REVEAL,
        scrollTrigger: { trigger: one('videoReveal'), start: ENTER, once: true },
      })
    })
  })

  return (
    <section ref={root} {...props}>
      {children}
    </section>
  )
}
