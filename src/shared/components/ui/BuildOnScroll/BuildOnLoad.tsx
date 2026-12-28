'use client'

import { useRef, type ReactNode } from 'react'
import { addParts } from '@/shared/animation/build'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { cx } from '@/shared/lib/cx'
import styles from './BuildOnLoad.module.css'

/**
 * Builds the drawing inside it once, for drawings at the top of a page. The CSS fades the drawing in;
 * if that has already begun when this code arrives, the drawing stays complete and nothing jumps.
 */
export function BuildOnLoad({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add(media.motion, () => {
      if (!root.current || Number(getComputedStyle(root.current).opacity) > 0.1) return
      const timeline = gsap.timeline({ defaults: { ease: 'power1.out' }, delay: 0.2 })
      addParts(timeline, root.current)
      timeline.timeScale(0.55)
    })
  })

  return (
    <div ref={root} className={cx(styles.fade, className)} aria-hidden="true">
      {children}
    </div>
  )
}
