'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { ENTER, FADE_UP, introReveal } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

export function ProductsMotion({ children, ...props }: ComponentPropsWithoutRef<'section'>) {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const { one } = motionTargets(root)
    gsap.matchMedia().add(media.motion, () => {
      introReveal(one('intro'))
      gsap.from(one('stage'), { ...FADE_UP, scrollTrigger: { trigger: one('stage'), start: ENTER, once: true } })
    })
  })

  return (
    <section ref={root} {...props}>
      {children}
    </section>
  )
}
