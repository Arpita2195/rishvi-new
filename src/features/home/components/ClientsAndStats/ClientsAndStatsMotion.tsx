'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { ENTER, FADE_UP, POP_IN } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

export function ClientsAndStatsMotion({ children, ...props }: ComponentPropsWithoutRef<'div'>) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const { one, all } = motionTargets(root)

    gsap.matchMedia().add(media.motion, () => {
      const intro = one('intro')
      const figure = one('figure')
      const total = figure.textContent
      const count = { value: 0 }
      const show = () => (figure.textContent = `${Math.round(count.value)}+`)

      // The words come in, the number grows as it counts up and then pulses once
      gsap
        .timeline({ scrollTrigger: { trigger: intro, start: ENTER, once: true } })
        .from(intro, { ...FADE_UP })
        .fromTo(count, { value: 0 }, { value: parseInt(total ?? '', 10), duration: 1.2, ease: 'power2.out', onStart: show, onUpdate: show }, 0)
        .from(figure, { scale: 0.85, duration: 1.2, ease: 'power2.out' }, 0)
        .to(figure, { scale: 1.06, duration: 0.16, ease: 'sine.inOut', yoyo: true, repeat: 1, clearProps: 'transform' })

      // The logo tiles pop in as one wave from the first corner
      gsap.from(all('logo'), {
        ...POP_IN,
        stagger: { amount: 0.6, grid: 'auto', from: 'start' },
        scrollTrigger: { trigger: one('logos'), start: ENTER, once: true },
      })

      return () => {
        figure.textContent = total
      }
    })
  })

  return (
    <div ref={root} {...props}>
      {children}
    </div>
  )
}
