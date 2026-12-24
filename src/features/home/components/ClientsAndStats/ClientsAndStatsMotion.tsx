'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { CLEAR_REVEAL, headingReveal } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

export function ClientsAndStatsMotion({ children, ...props }: ComponentPropsWithoutRef<'div'>) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP((_context, contextSafe) => {
    const { one, all } = motionTargets(root)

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

      // Statistics: staggered entrance and count-up
      const statsTimeline = gsap
        .timeline({ scrollTrigger: { trigger: one('stats'), start: 'top 85%', once: true } })
        .from(
          all('statItem'),
          { y: 24, autoAlpha: 0, duration: 0.65, stagger: 0.1, ease: 'power3.out', clearProps: CLEAR_REVEAL },
          0,
        )
        .from(
          all('statIcon'),
          {
            y: 12,
            scale: 0.88,
            autoAlpha: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'back.out(1.4)',
            clearProps: CLEAR_REVEAL,
          },
          0.05,
        )

      all('statCount').forEach((count, i) => {
        statsTimeline.fromTo(
          count,
          { textContent: 0 },
          {
            textContent: Number(count.dataset.to),
            duration: 1.7,
            snap: { textContent: 1 },
            ease: 'power2.out',
          },
          0.12 + i * 0.08,
        )
      })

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
