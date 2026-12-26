'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { ENTER, FADE_UP, revealLines } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

/**
 * A page section with the site's entrance animations:
 * data-motion="heading" slides up line by line, data-motion="reveal" fades up
 * (data-delay in seconds).
 */
export function RevealSection({ children, ...props }: ComponentPropsWithoutRef<'section'>) {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const { all } = motionTargets(root)

    gsap.matchMedia().add(media.motion, () => {
      all('heading').forEach(heading => revealLines(heading))

      all('reveal').forEach(el => {
        gsap.from(el, {
          ...FADE_UP,
          delay: Number(el.dataset.delay ?? 0),
          scrollTrigger: { trigger: el, start: ENTER, once: true },
        })
      })
    })
  })

  return (
    <section ref={root} {...props}>
      {children}
    </section>
  )
}
