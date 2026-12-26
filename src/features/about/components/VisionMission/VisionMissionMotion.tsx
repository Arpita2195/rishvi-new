'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { followMouse } from '@/shared/animation/glow'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'

/** Draws the panel's lines and fades its columns up, once, when it comes into view. */
export function VisionMissionMotion({ children, ...props }: ComponentPropsWithoutRef<'div'>) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const { one, all } = motionTargets(root)

    const mm = gsap.matchMedia()
    mm.add(media.motion, () => {
      gsap
        .timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: { trigger: root.current, start: 'top 78%', once: true },
        })
        .from(one('accent'), { scaleX: 0, duration: 0.9, ease: 'power2.inOut' })
        .from(one('divider'), { scaleY: 0, duration: 0.6 }, 0.35)
        .from(all('column'), { opacity: 0, y: 16, duration: 0.6, stagger: 0.12 }, 0.45)
    })

    mm.add(`${media.motion} and ${media.finePointer}`, () => followMouse(all('column'), all('glow')))
  })

  return (
    <div ref={root} {...props}>
      {children}
    </div>
  )
}
