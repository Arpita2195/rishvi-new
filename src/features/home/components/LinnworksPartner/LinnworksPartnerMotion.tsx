'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { ENTER, FADE_UP, float, introReveal } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

export function LinnworksPartnerMotion({ children, ...props }: ComponentPropsWithoutRef<'section'>) {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const { one } = motionTargets(root)

    gsap.matchMedia().add(media.motion, () => {
      introReveal(one('intro'), [one('cta')])

      gsap.from(one('frameReveal'), {
        ...FADE_UP,
        scrollTrigger: { trigger: one('frameReveal'), start: ENTER, once: true },
      })

      gsap.set(one('frameFloat'), { y: 4 })
      float(one('frameFloat'), one('frameReveal'), { y: -6, duration: 3.8 })
    })
  })

  return (
    <section ref={root} {...props}>
      {children}
    </section>
  )
}
