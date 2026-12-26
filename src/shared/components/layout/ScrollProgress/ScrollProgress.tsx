'use client'

import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import styles from './ScrollProgress.module.css'

/** Reading progress bar. Also re-measures scroll animations once fonts and images are in. */
export function ScrollProgress() {
  const bar = useRef<HTMLElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add(media.motion, () => {
      gsap.fromTo(
        bar.current,
        { scaleX: 0 },
        { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } },
      )
    })

    // The load event may already have fired before hydration, so wait for the fonts as well
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)
    return () => window.removeEventListener('load', refresh)
  })

  return <i ref={bar} className={styles.progress} aria-hidden="true" />
}
