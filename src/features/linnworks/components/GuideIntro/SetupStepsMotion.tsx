'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { CLEAR_REVEAL, ENTER } from '@/shared/animation/presets'

/** Cascades the 1 -> 2 -> 3 setup steps in once, and scrubs the connecting line both ways on scroll. */
export function SetupStepsMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(media.motion, () => {
        const line = root.current?.querySelector('[data-motion="setupLine"]')
        const items = root.current?.querySelectorAll('[data-motion="setupItem"]')
        if (!items?.length) return

        gsap.from(items, {
          x: -16,
          autoAlpha: 0,
          duration: 0.42,
          stagger: 0.14,
          ease: 'power2.out',
          clearProps: CLEAR_REVEAL,
          scrollTrigger: { trigger: root.current, start: ENTER, once: true },
        })

        if (line) {
          gsap.fromTo(
            line,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: { trigger: root.current, start: 'top 80%', end: 'bottom 55%', scrub: 0.3 },
            },
          )
        }
      })
    },
    { scope: root },
  )

  return <div ref={root}>{children}</div>
}
