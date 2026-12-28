'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { ENTER, FADE_UP, introReveal } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

export function StatsMotion({ children, ...props }: ComponentPropsWithoutRef<'section'>) {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const { all } = motionTargets(root)
    const intro = all('intro')[0]

    gsap.matchMedia().add(media.motion, () => {
      if (intro) introReveal(intro)

      // Staggered entrance and count-up
      const timeline = gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: ENTER, once: true } })
        .from(all('item'), { ...FADE_UP, stagger: 0.05 }, 0)

      all('count').forEach((count, i) => {
        timeline.fromTo(
          count,
          { textContent: 0 },
          {
            textContent: Number(count.dataset.to),
            duration: 1,
            snap: { textContent: 1 },
            ease: 'power2.out',
          },
          i * 0.05,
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
