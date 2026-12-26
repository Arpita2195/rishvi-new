'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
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

    // The glow trails a little behind the mouse. CSS :hover shows and hides it, so it can never stay on
    mm.add(`${media.motion} and ${media.finePointer}`, () => {
      const listeners = new AbortController()

      all('column').forEach((column, i) => {
        const glow = all('glow')[i]
        const moveX = gsap.quickTo(glow, 'x', { duration: 0.5, ease: 'power3' })
        const moveY = gsap.quickTo(glow, 'y', { duration: 0.5, ease: 'power3' })
        const follow = (event: PointerEvent, entering: boolean) => {
          const box = column.getBoundingClientRect()
          const x = event.clientX - box.left
          const y = event.clientY - box.top
          // On entering it starts under the mouse instead of flying in from its last place
          if (entering) {
            moveX(x, x)
            moveY(y, y)
          } else {
            moveX(x)
            moveY(y)
          }
        }
        const { signal } = listeners
        column.addEventListener('pointerenter', event => follow(event, true), { signal })
        column.addEventListener('pointermove', event => follow(event, false), { signal })
      })

      return () => listeners.abort()
    })
  })

  return (
    <div ref={root} {...props}>
      {children}
    </div>
  )
}
