'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { CLEAR_REVEAL, float, headingReveal } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'
import styles from './LinnworksPartner.module.css'

export function LinnworksPartnerMotion({ children, ...props }: ComponentPropsWithoutRef<'section'>) {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const { one } = motionTargets(root)
    const mm = gsap.matchMedia()

    mm.add(media.motion, () => {
      headingReveal({
        trigger: one('copy'),
        kicker: { target: one('kicker'), y: 14, duration: 0.55 },
        heading: { target: one('heading'), at: 0.1 },
        then: [
          { target: one('desc'), y: 16, duration: 0.6, at: 0.24 },
          { target: one('cta'), y: 14, duration: 0.55, at: 0.34 },
        ],
      })

      gsap.from(one('frameReveal'), {
        y: 24,
        autoAlpha: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: CLEAR_REVEAL,
        scrollTrigger: { trigger: one('frameReveal'), start: 'top 85%', once: true },
      })

      gsap.set(one('frameFloat'), { y: 4 })
      float(one('frameFloat'), { y: -6, duration: 3.8 })
    })

    // 3D tilt and moving sheen, for a mouse or trackpad only
    mm.add(`${media.motion} and ${media.finePointer}`, () => {
      const el = one('tilt')
      const rx = gsap.quickTo(el, 'rotationX', { duration: 0.5, ease: 'power3.out' })
      const ry = gsap.quickTo(el, 'rotationY', { duration: 0.5, ease: 'power3.out' })

      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width
        const py = (e.clientY - r.top) / r.height
        ry((px - 0.5) * 8)
        rx((0.5 - py) * 6)
        el.style.setProperty('--sx', `${px * 100}%`)
        el.style.setProperty('--sy', `${py * 100}%`)
        el.classList.add(styles.isTilt)
      }
      const leave = () => {
        rx(0)
        ry(0)
        el.classList.remove(styles.isTilt)
      }

      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', leave)
      return () => {
        el.removeEventListener('pointermove', move)
        el.removeEventListener('pointerleave', leave)
        gsap.set(el, { clearProps: 'rotationX,rotationY,transform' })
      }
    })
  })

  return (
    <section ref={root} {...props}>
      {children}
    </section>
  )
}
