'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { CLEAR_REVEAL, ENTER, FADE_UP, POP_IN } from '@/shared/animation/presets'

/** How each part of a card comes in, by its data-motion name. GSAP writes into these, so each call gets its own. */
const entrance = (name: string | undefined): gsap.TweenVars => {
  const line = { duration: 0.25, ease: 'power1.inOut', clearProps: CLEAR_REVEAL }
  if (name === 'line') return { ...line, scaleY: 0, transformOrigin: '50% 0' }
  if (name === 'line-up') return { ...line, scaleY: 0, transformOrigin: '50% 100%' }
  if (name === 'row') return { x: -10, autoAlpha: 0, duration: 0.3, ease: 'power2.out', clearProps: CLEAR_REVEAL }
  if (name === 'mark') return { ...POP_IN }
  return { ...FADE_UP }
}

/**
 * Builds a hero card once, part after part in reading order, when it comes on screen.
 * Then data-built starts the quiet endless movement in the stylesheets.
 */
export function HeroVisualMotion({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add(media.motion, () => {
      const card = root.current
      if (!card) return

      // The endless movement rests while the card is off screen
      let seen = false
      const live = () => card.toggleAttribute('data-built', seen && timeline.progress() === 1)
      const timeline = gsap.timeline({ paused: true, onComplete: live })
      card.querySelectorAll<HTMLElement>('[data-motion]').forEach((part, i) => {
        timeline.from(part, entrance(part.dataset.motion), i * 0.05)
      })
      ScrollTrigger.create({
        trigger: card,
        start: 'top bottom',
        end: 'bottom top',
        // Called at once when the card is on screen from the start, so the timeline has to exist already
        onToggle: ({ isActive }) => {
          seen = isActive
          live()
        },
      })
      ScrollTrigger.create({ trigger: card, start: ENTER, once: true, onEnter: () => timeline.play() })

      return () => card.removeAttribute('data-built')
    })

    return () => mm.revert()
  })

  // The cards only picture what the words beside them already say
  return (
    <div ref={root} className={className} aria-hidden="true">
      {children}
    </div>
  )
}
