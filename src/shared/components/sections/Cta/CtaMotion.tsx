'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { CLEAR_REVEAL, float, splitLines } from '@/shared/animation/presets'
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

      const split = splitLines(one('heading'))
      gsap
        .timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: { trigger: banner, start: 'top 85%', once: true },
          onComplete: () => split.revert(),
        })
        .fromTo(
          banner,
          { y: 26, scale: 0.96, autoAlpha: 0 },
          { y: 0, scale: 1, autoAlpha: 1, duration: 0.75, clearProps: CLEAR_REVEAL },
          0,
        )
        .from(split.lines, { yPercent: 105, duration: 0.75, stagger: 0.1 }, 0.18)
        .from(one('btnWrap'), { y: 16, autoAlpha: 0, duration: 0.6, clearProps: CLEAR_REVEAL }, 0.38)

      // Gentle floating of the background orbs and rings
      float(one('orbOne'), { x: 56, y: 28, scale: 1.12, duration: 5.2 })
      float(one('orbTwo'), { x: -58, y: -28, scale: 1.12, duration: 6 })
      float(one('ringOne'), { x: -30, y: 20, rotation: 12, duration: 7.2 })
      float(one('ringTwo'), { x: 32, y: -20, rotation: -12, duration: 8 })
    })

    // A soft spotlight follows the mouse
    mm.add(media.motion, () => {
      const spotlight = one('spotlight')

      const move = contextSafe!((e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return
        const rect = banner.getBoundingClientRect()
        gsap.to(spotlight, {
          x: e.clientX - rect.left - 180,
          y: e.clientY - rect.top - 180,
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
