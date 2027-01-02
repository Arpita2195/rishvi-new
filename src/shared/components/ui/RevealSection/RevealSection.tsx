'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { ENTER, FADE_UP, POP_IN, revealLines, SLIDE_LEFT, SLIDE_RIGHT } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'
import { cx } from '@/shared/lib/cx'
import styles from './RevealSection.module.css'

type RevealSectionProps = ComponentPropsWithoutRef<'section'> & { upWhenNarrow?: boolean }

/**
 * A page section with the site's entrance animations:
 * - data-motion="heading" slides up line by line
 * - data-motion="reveal" fades up
 * - data-motion="reveal-left" slides in from the left
 * - data-motion="reveal-right" slides in from the right
 * - data-motion="pop" scales gently in
 * (data-delay in seconds). With upWhenNarrow, the sideways ones fade up where columns are stacked.
 */
export function RevealSection({ className, children, upWhenNarrow, ...props }: RevealSectionProps) {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const { all } = motionTargets(root)
      const mm = gsap.matchMedia()

      mm.add(media.motion, () => {
        const narrow = upWhenNarrow && window.matchMedia('(max-width: 960px)').matches
        const mobile = window.matchMedia('(pointer: coarse), (max-width: 768px)').matches

        if (!mobile) {
          all('heading').forEach(heading => revealLines(heading))
        }

        const directional = [
          ['reveal', FADE_UP],
          ['reveal-left', SLIDE_LEFT],
          ['reveal-right', SLIDE_RIGHT],
          ['pop', POP_IN],
        ] as const

        directional.forEach(([target, preset]) => {
          all(target).forEach(el => {
            gsap.from(el, {
              ...(narrow && target.startsWith('reveal-') ? FADE_UP : preset),
              delay: Number(el.dataset.delay ?? 0),
              scrollTrigger: { trigger: el, start: ENTER, once: true },
            })
          })
        })
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section ref={root} className={cx(styles.section, className)} {...props}>
      {children}
    </section>
  )
}
