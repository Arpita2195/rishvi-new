'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'

/** The bars grow while the chart comes into view. */
export function ChartMotion({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const { all } = motionTargets(root)
    gsap.matchMedia().add(media.motion, () => {
      gsap.from(all('bar'), {
        scaleY: 0.2,
        transformOrigin: '50% 100%',
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.05,
        scrollTrigger: { trigger: root.current, start: 'top 84%', once: true },
      })
    })
  })

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}
