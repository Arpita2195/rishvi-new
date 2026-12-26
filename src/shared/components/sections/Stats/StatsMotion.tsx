'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { CLEAR_REVEAL } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

export function StatsMotion({ children, ...props }: ComponentPropsWithoutRef<'section'>) {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const { all } = motionTargets(root)

    gsap.matchMedia().add(media.motion, () => {
      // Staggered entrance and count-up
      const timeline = gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: 'top 85%', once: true } })
        .from(
          all('item'),
          { y: 24, autoAlpha: 0, duration: 0.65, stagger: 0.1, ease: 'power3.out', clearProps: CLEAR_REVEAL },
          0,
        )
        .from(
          all('icon'),
          {
            y: 12,
            scale: 0.88,
            autoAlpha: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'back.out(1.4)',
            clearProps: CLEAR_REVEAL,
          },
          0.05,
        )

      all('count').forEach((count, i) => {
        timeline.fromTo(
          count,
          { textContent: 0 },
          {
            textContent: Number(count.dataset.to),
            duration: 1.7,
            snap: { textContent: 1 },
            ease: 'power2.out',
          },
          0.12 + i * 0.08,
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
