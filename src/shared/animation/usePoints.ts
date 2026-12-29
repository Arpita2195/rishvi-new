import type { RefObject } from 'react'
import { addParts, HEAD_START, playWhenSeen } from './build'
import { gsap, useGSAP } from './gsap'
import { media } from './media'
import { motionTargets } from './targets'

/** A point lights up once this much of its part of the drawing is there. */
const LIT_AT = 0.4

/**
 * Joins a drawing (data-motion="scene") to a list of points (data-motion="point", with data-point as number).
 * The drawing builds up once when it is seen, one unit of time per point, and a point waits (data-waiting) until
 * its part is there. With the mouse on a point, everything with the same data-point gets data-on.
 */
export function usePoints(
  root: RefObject<HTMLElement | null>,
  addMore?: (timeline: gsap.core.Timeline, one: (name: string) => HTMLElement) => void,
) {
  useGSAP(() => {
    const { all, one } = motionTargets(root)
    const board = root.current
    const scene = one('scene')
    const points = all('point')
    if (!board) return

    const mm = gsap.matchMedia()

    mm.add(media.motion, () => {
      const light = (now: number) =>
        points.forEach((point, i) => point.toggleAttribute('data-waiting', now < i + LIT_AT))

      const timeline = gsap.timeline({
        paused: true,
        defaults: { ease: 'none' },
        onUpdate: () => light(timeline.time()),
      })
      addParts(timeline, scene)
      addMore?.(timeline, one)
      // Starts with the first parts in place, so nobody sees an empty drawing
      playWhenSeen(timeline, scene, { from: HEAD_START })
      light(timeline.time())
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
}
