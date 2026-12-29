'use client'

import { useRef, type ReactNode } from 'react'
import { addParts, HEAD_START, playWhenSeen } from '@/shared/animation/build'
import { gsap, ScrollTrigger, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'

interface Props {
  className?: string
  /** For real pictures, whose texts are read out. */
  shown?: boolean
  children: ReactNode
}

/**
 * Builds the drawing inside it once, when it comes on screen. data-live then starts the quiet, endless
 * movement of the stylesheets, and is taken away again while the drawing is off screen.
 */
export function LiveDrawing({ className, shown, children }: Props) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add(media.motion, () => {
      const drawing = root.current
      if (!drawing) return
      const timeline = gsap.timeline({ paused: true, defaults: { ease: 'none' } })
      addParts(timeline, drawing)
      playWhenSeen(timeline, drawing, { from: HEAD_START, duration: 0.9 })
      ScrollTrigger.create({
        trigger: drawing,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: ({ isActive }) => drawing.toggleAttribute('data-live', isActive),
      })
      return () => drawing.removeAttribute('data-live')
    })
  })

  return (
    <div ref={root} className={className} aria-hidden={!shown}>
      {children}
    </div>
  )
}
