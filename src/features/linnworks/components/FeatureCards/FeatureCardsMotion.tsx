'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { CLEAR_REVEAL, ENTER } from '@/shared/animation/presets'

/**
 * Brings each card in FeatureCards to life on scroll: pops its icon/number marker
 * and cascades its bullet points into view.
 */
export function FeatureCardsMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(media.motion, () => {
        const cards = root.current?.querySelectorAll<HTMLElement>('[data-motion="card"]')
        if (!cards?.length) return

        cards.forEach((card, i) => {
          const marker = card.querySelector('[data-motion="marker"]')
          const points = card.querySelectorAll('[data-motion="point"]')

          const tl = gsap.timeline({
            defaults: { ease: 'power2.out' },
            delay: (i % 3) * 0.06,
            scrollTrigger: { trigger: card, start: ENTER, once: true },
          })

          if (marker) {
            tl.from(
              marker,
              { scale: 0.85, autoAlpha: 0, duration: 0.35, ease: 'back.out(1.4)', clearProps: CLEAR_REVEAL },
              0.08,
            )
          }
          if (points.length > 0) {
            tl.from(
              points,
              {
                x: -8,
                autoAlpha: 0,
                duration: 0.3,
                stagger: { amount: Math.min(0.35, points.length * 0.05) },
                clearProps: CLEAR_REVEAL,
              },
              0.14,
            )
          }
        })
      })
    },
    { scope: root },
  )

  return <div ref={root}>{children}</div>
}
