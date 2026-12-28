'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { ENTER, FADE_UP } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

/** The table fades up, and each bar fills when its row comes into view. */
export function PrioritiesMotion({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const { all } = motionTargets(root)

    gsap.matchMedia().add(media.motion, () => {
      gsap.from(root.current, {
        ...FADE_UP,
        scrollTrigger: { trigger: root.current, start: ENTER, once: true },
      })
      all('bar').forEach(bar => {
        gsap.from(bar, {
          scaleX: 0,
          transformOrigin: '0% 50%',
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: { trigger: bar, start: 'top 90%', once: true },
        })
      })
    })
  })

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}
