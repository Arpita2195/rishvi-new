'use client'

import { useRef, type ReactNode } from 'react'
import { addParts, HEAD_START, playWhenSeen } from '@/shared/animation/build'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'
import { roadY } from './road'

/** Time from one station to the next; the way takes 1, the rest is for the station. */
const LEG = 1.7

/** The folder travels along the road with the scroll, and leaves something at every station. The stations themselves are built as soon as they are seen. */
export function JourneyMotion({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const { all, one } = motionTargets(root)
    const steps = all('step')
    const folder = one('folder')
    const road = one('road')
    const done = one('done')
    const added = all('add')
    const wide = '(min-width: 961px)'

    gsap.matchMedia().add({ motion: media.motion, wide }, ({ conditions }) => {
      if (!conditions?.motion || !root.current) return
      const across = conditions.wide
      /** How far the folder is: 0.5 is the first station, 3.5 the last. */
      const trip = { at: across ? 0.12 : 0.2 }

      /** Middle of the folder when it is `at` along a road that runs down. */
      const down = (at: number) => {
        const i = Math.min(Math.floor(at), steps.length - 1)
        const middle = (step: HTMLElement) => step.offsetTop + step.offsetHeight / 2
        const near = middle(steps[i])
        const other = at < i + 0.5 ? steps[i - 1] : steps[i + 1]
        if (!other) return near + (at - i - 0.5) * steps[i].offsetHeight
        return near + Math.abs(at - i - 0.5) * (middle(other) - near)
      }

      const place = () => {
        const { at } = trip
        if (across) {
          const column = road.offsetWidth / steps.length
          gsap.set(folder, { x: (at - 3.5) * column, y: roadY(at) - roadY(3.5) })
          // The last piece of road is coloured once the folder has arrived
          done.style.clipPath = `inset(-20px ${100 - (at / steps.length) * 100}% -20px -20px)`
        } else {
          const y = down(at)
          gsap.set(folder, { x: 0, y: y - folder.offsetTop - folder.offsetHeight / 2 })
          done.style.clipPath = `inset(0 0 ${road.offsetHeight - y}px 0)`
        }
        const current = Math.floor(at + 0.15)
        steps.forEach((step, i) => step.toggleAttribute('data-current', i === current && at > 0.3))
      }

      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        onUpdate: place,
        scrollTrigger: {
          trigger: root.current,
          start: 'top 92%',
          end: across ? 'center 55%' : 'bottom 82%',
          scrub: true,
          onRefresh: place,
        },
      })
      steps.forEach((step, i) => {
        const start = i * LEG
        timeline.to(trip, { at: i + 0.5, duration: 1, ease: 'sine.inOut' }, start)
        const station = gsap.timeline({ paused: true, defaults: { ease: 'none' } })
        addParts(station, step)
        playWhenSeen(station, step.querySelector('svg') ?? step, { from: HEAD_START })
        const part = added.find(({ dataset }) => Number(dataset.order) === i)
        if (part) timeline.from(part, { scale: 0, transformOrigin: '50% 100%', duration: 0.35 }, start + 1.2)
      })
      place()

      return () => {
        done.style.clipPath = ''
        steps.forEach(step => step.removeAttribute('data-current'))
      }
    })
  })

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}
