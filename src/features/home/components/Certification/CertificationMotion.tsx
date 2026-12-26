'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { CLEAR_REVEAL, headingReveal } from '@/shared/animation/presets'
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
        kicker: { target: one('kicker'), y: 12, duration: 0.5 },
        heading: { target: one('heading'), at: 0.08 },
        then: [{ target: one('sub'), y: 12, duration: 0.55, at: 0.22 }],
      })

      gsap.from(all('slot'), {
        y: 16,
        autoAlpha: 0,
        duration: 0.45,
        stagger: 0.05,
        ease: 'power3.out',
        clearProps: CLEAR_REVEAL,
        scrollTrigger: { trigger: one('grid'), start: 'top 96%', once: true },
      })
    })
  })

  return (
    <section ref={root} {...props}>
      {children}
    </section>
  )
}
