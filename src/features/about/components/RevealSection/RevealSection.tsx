'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { CLEAR_REVEAL, splitLines } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

/**
 * A page section with the site's entrance animations:
 * data-motion="heading" slides up line by line, data-motion="reveal" fades up
 * (data-delay in seconds), data-motion="count" counts up to data-to.
 */
export function RevealSection({ children, ...props }: ComponentPropsWithoutRef<'section'>) {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const { all } = motionTargets(root)

    gsap.matchMedia().add(media.motion, () => {
      const splits = all('heading').map(heading => {
        const split = splitLines(heading)
        gsap.from(split.lines, {
          yPercent: 105,
          duration: 0.75,
          stagger: 0.09,
          delay: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: heading, start: 'top 84%', once: true },
          onComplete: () => split.revert(),
        })
        return split
      })

      all('reveal').forEach(el => {
        gsap.from(el, {
          y: 20,
          autoAlpha: 0,
          duration: 0.65,
          delay: Number(el.dataset.delay ?? 0),
          ease: 'power3.out',
          clearProps: CLEAR_REVEAL,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })

      all('count').forEach(count => {
        gsap.fromTo(
          count,
          { textContent: 0 },
          {
            textContent: Number(count.dataset.to),
            duration: 1.7,
            snap: { textContent: 1 },
            ease: 'power2.out',
            scrollTrigger: { trigger: count, start: 'top 88%', once: true },
          },
        )
      })

      return () => splits.forEach(split => split.revert())
    })
  })

  return (
    <section ref={root} {...props}>
      {children}
    </section>
  )
}
