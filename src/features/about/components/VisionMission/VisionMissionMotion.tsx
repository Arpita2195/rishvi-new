'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'

/** Plays each card's drawing once, when it comes into view. */
export function VisionMissionMotion({ children, ...props }: ComponentPropsWithoutRef<'div'>) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const { one, all } = motionTargets(root)

    gsap.matchMedia().add(media.motion, () => {
      gsap
        .timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: { trigger: one('visionScene'), start: 'top 78%', once: true },
        })
        .set(all('lid'), { strokeDasharray: 1 })
        .from(all('lid'), { strokeDashoffset: 1, duration: 0.8, stagger: 0.03 }, 0)
        .from(one('eye'), { scaleY: 0.08, svgOrigin: '400 100', duration: 0.8 }, 0)
        .from(one('iris'), { scale: 0, svgOrigin: '400 100', duration: 0.6 }, 0.3)
        .from(one('sun'), { y: 26, duration: 0.6 }, 0.6)
        .from(all('ray'), { opacity: 0, y: 8, duration: 0.3, stagger: { each: 0.04, from: 'center' } }, 0.9)

      const rings = all('targetRing')
      gsap
        .timeline({ scrollTrigger: { trigger: one('missionScene'), start: 'top 78%', once: true } })
        .from(rings, { scale: 0, svgOrigin: '400 100', duration: 0.6, stagger: 0.05, ease: 'power3.out' }, 0)
        .from(one('arrow'), { x: -440, duration: 0.4, ease: 'power2.in' }, 0.65)
        .from(one('trail'), { opacity: 0, duration: 0.25, ease: 'none' }, 0.95)
        // The target gives a little when the arrow lands
        .to(rings, { scale: 1.05, svgOrigin: '400 100', duration: 0.13, yoyo: true, repeat: 1, ease: 'sine.out' }, 1.05)
    })
  })

  return (
    <div ref={root} {...props}>
      {children}
    </div>
  )
}
