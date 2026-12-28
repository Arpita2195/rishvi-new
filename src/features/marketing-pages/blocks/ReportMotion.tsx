'use client'

import { useRef, type ReactNode } from 'react'
import { ScrollTrigger, useGSAP, gsap } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'

/** Ticks the items one after the other while the sheet scrolls into view, and fills one part of the line for each. */
export function ReportMotion({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const { all } = motionTargets(root)
    const items = all('item')
    const parts = all('part')

    gsap.matchMedia().add(media.motion, () => {
      const show = (done: number) =>
        [items, parts].forEach(list => list.forEach((el, i) => el.toggleAttribute('data-waiting', i >= done)))

      items.forEach((item, i) => {
        ScrollTrigger.create({
          trigger: item,
          // The two items of a row share their place, so the right one follows a little later
          start: `top ${i % 2 ? 70 : 78}%`,
          onEnter: () => show(i + 1),
          onLeaveBack: () => show(i),
        })
      })
      show(items.filter(item => item.getBoundingClientRect().top < innerHeight * 0.7).length)
      return () => show(items.length)
    })
  })

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}
