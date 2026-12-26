'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'

/** How each kind of part starts; it always ends as drawn. `data-build` in scenes.tsx names the kind. */
const builds = {
  /** A line that draws itself; needs pathLength={1}. */
  draw: { strokeDashoffset: 1.01 },
  /** Appears out of its own centre. */
  pop: { scale: 0, transformOrigin: '50% 50%' },
  /** Grows upwards from its foot. */
  grow: { scaleY: 0, transformOrigin: '50% 100%' },
  /** Fills from left to right. */
  fill: { scaleX: 0, transformOrigin: '0% 50%' },
  /** Moves in from data-x, data-y. */
  move: {},
} as const satisfies Record<string, gsap.TweenVars>

const isBuild = (name: string | undefined): name is keyof typeof builds => name !== undefined && name in builds

/** Builds the scene of each tile while the tile scrolls into view, and back again. */
export function WhyMosaicMotion({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLUListElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(media.motion, () => {
        motionTargets(root)
          .all('tile')
          .forEach((tile) => {
            const timeline = gsap.timeline({
              defaults: { ease: 'none' },
              scrollTrigger: { trigger: tile, start: 'top 82%', end: 'top 30%', scrub: 0.5 },
            })
            tile.querySelectorAll<SVGElement>('[data-build]').forEach((part) => {
              const { build, at = '0', span = '0.2', x = '0', y = '0' } = part.dataset
              if (!isBuild(build)) return
              const duration = Number(span)
              if (build === 'move') {
                timeline.from(part, { x: Number(x), duration }, Number(at))
                // Up and down softly, so parts follow the curved lines they travel along.
                if (Number(y)) timeline.from(part, { y: Number(y), duration, ease: 'power1.inOut' }, Number(at))
              } else {
                timeline.from(part, { ...builds[build], duration }, Number(at))
              }
            })
          })
      })
    },
    { scope: root },
  )

  return (
    <ul ref={root} className={className}>
      {children}
    </ul>
  )
}
