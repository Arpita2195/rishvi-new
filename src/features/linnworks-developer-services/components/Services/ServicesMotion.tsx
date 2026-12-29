'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { HEAD_START, playWhenSeen } from '@/shared/animation/build'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'
import { leaderPath } from './leader'

/** Builds the platform block by block once it is seen, and lifts the block of the service under the pointer. */
export function ServicesMotion({ children, ...props }: ComponentPropsWithoutRef<'div'>) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP((_, contextSafe) => {
    const { all, one } = motionTargets(root)
    const board = root.current
    const scene = one('scene') as unknown as SVGSVGElement
    const icons = all('icon')
    const leaders = all('leader')
    const blocks = all('block')
    const dots = all('dot')
    const shadows = all('contact')
    const services = all('service')
    if (!board || !contextSafe) return

    /** Lets every line start at the middle of its icon, however long the texts are. */
    const joinLines = () => {
      const matrix = scene.getScreenCTM()?.inverse()
      if (!matrix) return
      leaders.forEach((leader, i) => {
        const { left, right, top, height } = icons[i].getBoundingClientRect()
        const from = new DOMPoint(i % 2 ? left - 6 : right + 6, top + height / 2).matrixTransform(matrix)
        const { bend, x, y } = leader.dataset
        leader.setAttribute('d', leaderPath(from, Number(bend), { x: Number(x), y: Number(y) }))
      })
    }
    const resize = new ResizeObserver(joinLines)
    resize.observe(board)

    const mm = gsap.matchMedia()

    mm.add(media.motion, () => {
      const turn = (now: number) =>
        services.forEach((service, i) => service.toggleAttribute('data-waiting', now < i + 0.6))

      const timeline = gsap.timeline({
        paused: true,
        defaults: { ease: 'none' },
        onUpdate: () => turn(timeline.time()),
      })
      blocks.forEach((block, i) => {
        timeline
          .from(block, { y: -40, duration: 0.9, ease: 'power1.out' }, i)
          .from(block, { autoAlpha: 0, duration: 0.25 }, i)
          .from(shadows[i], { autoAlpha: 0, duration: 0.8 }, i + 0.1)
          .from(leaders[i], { strokeDashoffset: 1.01, duration: 0.6 }, i + 0.45)
          .from(dots[i], { scale: 0, transformOrigin: '50% 50%', duration: 0.25 }, i + 0.95)
      })
      playWhenSeen(timeline, scene, { from: HEAD_START })
      turn(timeline.time())
      return () => services.forEach(service => service.removeAttribute('data-waiting'))
    })

    mm.add(media.finePointer, () => {
      const show = (index: string | undefined) => {
        board.toggleAttribute('data-hovering', index !== undefined)
        board
          .querySelectorAll<HTMLElement>('[data-service]')
          .forEach(part => part.toggleAttribute('data-on', part.dataset.service === index))
      }
      const over = ({ target }: Event) =>
        show((target as Element).closest<HTMLElement>('[data-service]')?.dataset.service)
      const leave = () => show(undefined)
      board.addEventListener('pointerover', over)
      board.addEventListener('pointerleave', leave)
      return () => {
        leave()
        board.removeEventListener('pointerover', over)
        board.removeEventListener('pointerleave', leave)
      }
    })

    return () => resize.disconnect()
  })

  return (
    <div ref={root} {...props}>
      {children}
    </div>
  )
}
