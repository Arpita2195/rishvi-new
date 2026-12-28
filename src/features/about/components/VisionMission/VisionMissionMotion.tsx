'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { followMouse } from '@/shared/animation/glow'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { ENTER } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

/** Draws the panel's lines once, when it comes into view. Its text is there with it: the panel is never blank. */
export function VisionMissionMotion({ children, ...props }: ComponentPropsWithoutRef<'div'>) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const { one, all } = motionTargets(root)

    const mm = gsap.matchMedia()
    mm.add(media.motion, () => {
      gsap
        .timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: { trigger: root.current, start: ENTER, once: true },
        })
        .from(one('accent'), { scaleX: 0, duration: 0.6 }, 0)
        .from(one('divider'), { scaleY: 0, duration: 0.4 }, 0)
        .from(all('column'), { y: 10, duration: 0.35, stagger: 0.05 }, 0)
    })

    mm.add(`${media.motion} and ${media.finePointer}`, () => followMouse(all('column'), all('glow')))
  })

  return (
    <div ref={root} {...props}>
      {children}
    </div>
  )
}
