'use client'

import { useEffect, useRef } from 'react'
import { media } from '@/shared/animation/media'
import styles from './ScrollProgress.module.css'

/** Reading progress bar driven by a lightweight rAF-throttled scroll listener (no GSAP dependency). */
export function ScrollProgress() {
  const bar = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = bar.current
    if (!el || !window.matchMedia(media.motion).matches) return

    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      el.style.transform = `scaleX(${progress})`
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return <i ref={bar} className={styles.progress} aria-hidden="true" />
}
