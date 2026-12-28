'use client'

import { useRef, type ReactNode } from 'react'
import { addParts } from '@/shared/animation/build'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { landed } from './flight'

/** With the scroll the message is written, flies over as a paper plane and gets its tick. */
export function MessageMotion({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add(media.motion, () => {
      const scene = root.current
      const path = scene?.querySelector<SVGPathElement>('[data-motion="path"]')
      const plane = scene?.querySelector('[data-motion="plane"]')
      const trail = scene?.querySelector('[data-motion="trail"]')
      if (!scene || !path || !plane || !trail) return

      const length = path.getTotalLength()
      const flight = { done: 0 }
      const place = () => {
        const at = flight.done * length
        const { x, y } = path.getPointAtLength(at)
        const before = path.getPointAtLength(Math.max(0, at - 3))
        const after = path.getPointAtLength(Math.min(length, at + 3))
        const angle = (Math.atan2(after.y - before.y, after.x - before.x) * 180) / Math.PI
        // Small when it leaves the message, full size soon after
        const scale = Math.min(1, flight.done * 7)
        plane.setAttribute('transform', `translate(${x} ${y}) rotate(${angle}) scale(${scale})`)
        trail.setAttribute('stroke-dashoffset', String(1.01 - flight.done))
      }

      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: scene, start: 'clamp(top 80%)', end: 'center 50%', scrub: 0.4 },
      })
      addParts(timeline, scene)
      timeline.to(flight, { done: 1, duration: 0.5, ease: 'sine.inOut', onUpdate: place }, 0.32)
      place()

      return () => {
        plane.setAttribute('transform', landed)
        trail.setAttribute('stroke-dashoffset', '0')
      }
    })
  })

  return (
    <div ref={root} className={className} aria-hidden="true">
      {children}
    </div>
  )
}
