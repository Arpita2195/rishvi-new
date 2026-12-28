'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { CLEAR_REVEAL, ENTER } from '@/shared/animation/presets'

/** Brings the table's rows in one after another, once, when the table comes into view. */
export function RowsMotion({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(media.motion, () => {
        gsap.from('tbody tr', {
          autoAlpha: 0,
          x: -18,
          duration: 0.35,
          ease: 'power2.out',
          // The same time for a short table and a long one
          stagger: { amount: 0.6 },
          clearProps: CLEAR_REVEAL,
          scrollTrigger: { trigger: root.current, start: ENTER, once: true },
        })

        const progress = root.current?.querySelector('[data-motion="progress"]')
        if (progress) {
          gsap.fromTo(
            progress,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'bottom 60%', scrub: 0.3 },
            },
          )
        }
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}
