'use client'

import { useRef, type ReactNode } from 'react'
import { addParts } from '@/shared/animation/build'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'

/** Each drawing builds itself once when it comes into view, one after the other; then the phone rings. */
export function ChannelsMotion({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const { all } = motionTargets(root)

    gsap.matchMedia().add(media.motion, () => {
      all('drawing').forEach((drawing, i) => {
        const timeline = gsap.timeline({
          defaults: { ease: 'power2.out' },
          delay: 0.2 + i * 0.18,
          scrollTrigger: { trigger: drawing, start: 'top 92%', once: true },
        })
        addParts(timeline, drawing)

        const phone = drawing.querySelector('[data-motion="phone"]')
        if (!phone) return
        timeline.to(phone, {
          keyframes: { rotation: [0, -7, 6, -5, 4, -2, 0] },
          duration: 0.9,
          ease: 'sine.inOut',
          transformOrigin: '50% 60%',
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
