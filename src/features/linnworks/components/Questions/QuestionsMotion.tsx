'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { CLEAR_REVEAL, ENTER } from '@/shared/animation/presets'

/** Slides FAQ items in one after another when the list scrolls into view. */
export function QuestionsMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add(media.motion, () => {
        const items = root.current?.firstElementChild?.children
        if (!items?.length) return
        gsap.from(items, {
          autoAlpha: 0,
          x: -16,
          duration: 0.45,
          ease: 'power2.out',
          stagger: 0.08,
          clearProps: CLEAR_REVEAL,
          scrollTrigger: { trigger: root.current, start: ENTER, once: true },
        })
      })
    },
    { scope: root },
  )

  return <div ref={root}>{children}</div>
}
