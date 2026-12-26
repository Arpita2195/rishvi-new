'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { headingReveal } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

export function ClientsAndStatsMotion({ children, ...props }: ComponentPropsWithoutRef<'div'>) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP((_context, contextSafe) => {
    const { one } = motionTargets(root)

    gsap.matchMedia().add(media.motion, () => {
      headingReveal({
        trigger: one('header'),
        kicker: { target: one('kicker'), y: 14, duration: 0.5 },
        heading: { target: one('heading'), at: 0.08 },
        then: [{ target: one('desc'), y: 14, duration: 0.55, at: 0.22 }],
      })

      // Seamless logo marquee: the track holds the logos twice. It slows down on hover.
      const marquee = one('marquee')
      const loop = gsap.fromTo(
        one('track'),
        { xPercent: 0 },
        { xPercent: -50, duration: 54, ease: 'none', repeat: -1 },
      )
      const setSpeed = (timeScale: number) =>
        contextSafe!(() => {
          gsap.to(loop, { timeScale, duration: 0.4, ease: 'power2.out' })
        })
      const slowDown = setSpeed(0.15)
      const resume = setSpeed(1)
      marquee.addEventListener('mouseenter', slowDown)
      marquee.addEventListener('mouseleave', resume)

      return () => {
        marquee.removeEventListener('mouseenter', slowDown)
        marquee.removeEventListener('mouseleave', resume)
      }
    })
  })

  return (
    <div ref={root} {...props}>
      {children}
    </div>
  )
}
