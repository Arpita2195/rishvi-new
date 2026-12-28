'use client'

import { useRef, type ReactNode } from 'react'
import { usePoints } from '@/shared/animation/usePoints'
import { armAngles } from './screen'

/** Fills the panels one after the other with the scroll. The arm points at the panel that comes in. */
export function WhyChooseMotion({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  usePoints(root, (timeline, one) => {
    const arm = one('arm')
    timeline.set(arm, { rotation: armAngles[0], svgOrigin: '0 0' }, 0)
    armAngles.slice(1).forEach((rotation, i) => {
      timeline.to(arm, { rotation, svgOrigin: '0 0', duration: 0.5, ease: 'sine.inOut' }, i + 0.75)
    })
  })

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}
