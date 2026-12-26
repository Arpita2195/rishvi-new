'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { ENTER, FADE_UP, headingReveal } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

export function CertificationMotion({ children, ...props }: ComponentPropsWithoutRef<'section'>) {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const { one, all } = motionTargets(root)

    // The width condition rebuilds the animations when the layout switches
    gsap.matchMedia().add({ motion: media.motion, wide: '(min-width: 641px)' }, ({ conditions }) => {
      if (!conditions!.motion) return

      headingReveal({
        trigger: one('header'),
        kicker: one('kicker'),
        heading: one('heading'),
        then: [one('sub')],
      })

      gsap.from(all('slot'), {
        ...FADE_UP,
        stagger: 0.05,
        scrollTrigger: { trigger: one('grid'), start: ENTER, once: true },
      })
    })
  })

  return (
    <section ref={root} {...props}>
      {children}
    </section>
  )
}
