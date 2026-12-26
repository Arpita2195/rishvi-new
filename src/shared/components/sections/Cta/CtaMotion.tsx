'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { float, headingReveal } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

export function CtaMotion({ children, ...props }: ComponentPropsWithoutRef<'section'>) {
  const root = useRef<HTMLElement>(null)

  useGSAP((_context, contextSafe) => {
    const { one } = motionTargets(root)
    const mm = gsap.matchMedia()
    const banner = one('banner')

    // The width condition rebuilds the animations when the layout switches
    mm.add({ motion: media.motion, wide: '(min-width: 641px)' }, ({ conditions }) => {
      if (!conditions!.motion) return

      headingReveal({
        trigger: banner,
        kicker: banner,
        heading: one('heading'),
        then: [one('btnWrap')],
      })

      // Gentle floating of the light, the orbs and the rings
      gsap.set(one('shimmer'), { xPercent: -3, yPercent: -2 })
      float(one('shimmer'), banner, { xPercent: 4, yPercent: 3, scale: 1.06, duration: 6 })
      float(one('orbOne'), banner, { x: 56, y: 28, scale: 1.12, duration: 5.2 })
      float(one('orbTwo'), banner, { x: -58, y: -28, scale: 1.12, duration: 6 })
      float(one('ringOne'), banner, { x: -30, y: 20, rotation: 12, duration: 7.2 })
      float(one('ringTwo'), banner, { x: 32, y: -20, rotation: -12, duration: 8 })
    })

    // A soft spotlight follows the mouse
    mm.add(media.motion, () => {
      const spotlight = one('spotlight')

      const move = contextSafe!((e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return
        const rect = banner.getBoundingClientRect()
        gsap.to(spotlight, {
          x: e.clientX - rect.left - 212,
          y: e.clientY - rect.top - 212,
          opacity: 1,
          duration: 0.45,
          ease: 'power2.out',
          overwrite: 'auto',
        })
      })
      const leave = contextSafe!(() => {
        gsap.to(spotlight, { opacity: 0, duration: 0.5, ease: 'power2.out', overwrite: 'auto' })
      })

      banner.addEventListener('pointermove', move)
      banner.addEventListener('pointerleave', leave)
      return () => {
        banner.removeEventListener('pointermove', move)
        banner.removeEventListener('pointerleave', leave)
      }
    })
  })

  return (
    <section ref={root} {...props}>
      {children}
    </section>
  )
}
