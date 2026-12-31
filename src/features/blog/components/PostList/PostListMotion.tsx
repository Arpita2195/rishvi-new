'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { ENTER, FADE_UP } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

/** The cards rise in as they are reached. */
export function PostListMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const { all } = motionTargets(root)

      gsap.matchMedia().add(media.motion, () => {
        all('card').forEach((card, i) => {
          gsap.from(card, { ...FADE_UP, y: 24, delay: (i % 3) * 0.07, scrollTrigger: { trigger: card, start: ENTER, once: true } })
        })
      })
    },
    { scope: root },
  )

  return <div ref={root}>{children}</div>
}
