'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { float } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

/**
 * The cards float slowly, each at its own pace, while they are on the screen. The CSS fans
 * them out when the page opens, so that starts with the first frame.
 */
export function BlogHeroMotion({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const { all } = motionTargets(root)

      gsap.matchMedia().add(media.motion, () => {
        const stack = root.current!
        float(all('front'), stack, { y: -8, duration: 2.8, delay: 1 })
        float(all('back-left'), stack, { x: -5, y: 4, rotation: -1.5, duration: 3.4, delay: 1 })
        float(all('back-right'), stack, { x: 5, y: -6, rotation: 1.5, duration: 3.1, delay: 1 })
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
