'use client'

import { useRef, type ReactNode } from 'react'
import { addParts } from '@/shared/animation/build'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'
import { armAngles } from './screen'

/** A point lights up once this much of its panel is there. */
const LIT_AT = 0.4

/**
 * Fills the panels one after the other with the scroll. The arm points at the panel
 * and the point in the list lights up with it. With the mouse on a point, its panel gets a frame.
 */
export function WhyChooseMotion({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const { all, one } = motionTargets(root)
    const board = root.current
    const scene = one('scene')
    const arm = one('arm')
    const points = all('point')
    if (!board) return

    const mm = gsap.matchMedia()

    mm.add(media.motion, () => {
      const light = (now: number) =>
        points.forEach((point, i) => point.toggleAttribute('data-waiting', now < i + LIT_AT))

      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        onUpdate: () => light(timeline.time()),
        scrollTrigger: { trigger: scene, start: 'clamp(top 78%)', end: 'center 54%', scrub: 0.3 },
      })
      addParts(timeline, scene)
      timeline.set(arm, { rotation: armAngles[0], svgOrigin: '0 0' }, 0)
      armAngles.slice(1).forEach((rotation, i) => {
        timeline.to(arm, { rotation, svgOrigin: '0 0', duration: 0.5, ease: 'sine.inOut' }, i + 0.75)
      })
      light(0)
      return () => points.forEach(point => point.removeAttribute('data-waiting'))
    })

    mm.add(media.finePointer, () => {
      const show = (index?: string) =>
        board
          .querySelectorAll<HTMLElement>('[data-point]')
          .forEach(part => part.toggleAttribute('data-on', part.dataset.point === index))
      const over = ({ target }: Event) => show((target as Element).closest<HTMLElement>('[data-point]')?.dataset.point)
      const leave = () => show()
      board.addEventListener('pointerover', over)
      board.addEventListener('pointerleave', leave)
      return () => {
        leave()
        board.removeEventListener('pointerover', over)
        board.removeEventListener('pointerleave', leave)
      }
    })
  })

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}
