'use client'

import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { whileVisible } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

gsap.registerPlugin(MotionPathPlugin)

/** Sends a document along the ways in their order and lights up where it is. Rests while it is off the screen. */
export function CornerModelMotion({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const { all } = motionTargets(root)

    // Starts again where CornerModel.module.css shows the other layout
    gsap.matchMedia().add({ motion: media.motion, wide: '(min-width: 1081px)' }, ({ conditions }) => {
      const model = all('model').find(drawing => getComputedStyle(drawing).display !== 'none')
      if (!conditions?.motion || !model) return
      const parts = (name: string) => Array.from(model.querySelectorAll<SVGElement>(`[data-motion="${name}"]`))
      const corners = parts('corner')
      const [page] = parts('document')
      const ways = parts('way')
      const clear = () => [...ways, ...corners].forEach(part => part.removeAttribute('data-on'))

      const timeline = gsap.timeline({ repeat: -1, repeatDelay: 1.6, scrollTrigger: whileVisible(model) })
      ways.forEach(way => {
        const trip = way.querySelector<SVGPathElement>('[data-motion="trip"]')
        if (!trip || !page) return
        const corner = corners[Number(way.dataset.to)]
        timeline
          .call(() => {
            clear()
            way.toggleAttribute('data-on', true)
          })
          .set(page, { autoAlpha: 1 })
          .fromTo(
            page,
            { motionPath: { path: trip, align: trip, alignOrigin: [0.5, 0.5], start: 0, end: 0 } },
            {
              motionPath: { path: trip, align: trip, alignOrigin: [0.5, 0.5] },
              duration: gsap.utils.clamp(0.9, 2, trip.getTotalLength() / 190),
              ease: 'power1.inOut',
              immediateRender: false,
            },
          )
          .call(() => corner?.toggleAttribute('data-on', true))
          .set(page, { autoAlpha: 0 })
          .to({}, { duration: 0.55 })
      })
      timeline.call(clear)
      return clear
    })
  })

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}
