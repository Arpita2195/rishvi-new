'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { addActs } from './acts'
import styles from './StoryDrawing.module.css'

interface Props {
  wide: ReactNode
  /** The same story for a narrow screen, with fewer things beside each other so its words stay readable. */
  phone: ReactNode
}

/** Seconds that the finished drawing stands still before the story starts again. */
const REST = 3.5

/**
 * A drawing that tells a short story, one thing after the other (Act). It is finished from the start, so nothing
 * jumps when the page opens; without movement it stays that way. The story rests while it is off screen.
 */
export function StoryDrawing({ wide, phone }: Props) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add({ motion: media.motion, narrow: '(max-width: 600px)' }, ({ conditions }) => {
      const drawing = root.current?.children[conditions?.narrow ? 1 : 0]
      if (!conditions?.motion || !drawing) return
      const story = gsap.timeline({ paused: true, delay: 1.2, repeat: -1, repeatDelay: REST, defaults: { ease: 'power2.out' } })
      addActs(story, drawing)
      ScrollTrigger.create({
        trigger: drawing,
        start: 'top 85%',
        end: 'bottom top',
        onToggle: ({ isActive }) => story.paused(!isActive),
      })
    })
  })

  return (
    <div ref={root} className={styles.drawing} aria-hidden="true">
      <div className={styles.wide}>{wide}</div>
      <div className={styles.phone}>{phone}</div>
    </div>
  )
}
