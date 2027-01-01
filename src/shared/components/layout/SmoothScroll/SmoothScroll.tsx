'use client'

import Lenis from 'lenis'
import { gsap, ScrollTrigger, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'

/**
 * An address like /contact-us/#support opens at that section. The browser's own way there
 * is cut off when Lenis starts, so go again now, and once more when everything has its size.
 */
function openAtHash(lenis: Lenis) {
  const [visit] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
  const target = document.getElementById(window.location.hash.slice(1))
  // After a reload or "back" the browser returns to where the visitor was
  if (!target || visit?.type !== 'navigate') return () => {}

  const stop = new AbortController()
  const { signal } = stop
  const go = () => lenis.scrollTo(target, { immediate: true, force: true })
  go()
  // Not when the visitor is already on the way somewhere else
  for (const move of ['wheel', 'touchstart', 'keydown', 'pointerdown']) {
    window.addEventListener(move, () => stop.abort(), { once: true, passive: true, signal })
  }
  const settled = async () => {
    if (document.readyState !== 'complete') {
      await new Promise(resolve => window.addEventListener('load', resolve, { once: true, signal }))
    }
    await document.fonts.ready
    requestAnimationFrame(() => !signal.aborted && go())
  }
  void settled()
  return () => stop.abort()
}

/**
 * Lets the page glide after the mouse wheel instead of moving in steps. Give something that
 * scrolls by itself data-lenis-prevent. Not started without a mouse: Lenis listens to every
 * touch in a way that makes the browser wait for the page before it scrolls.
 */
export function SmoothScroll() {
  useGSAP(() => {
    gsap.matchMedia().add(`${media.motion} and ${media.finePointer}`, () => {
      const lenis = new Lenis({
        lerp: 0.12,
        // Let overflowing inner boxes (like a long textarea message) scroll themselves without trapping the page when there is no overflow.
        allowNestedScroll: true,
        // Links to a place on this page; the target's scroll-margin-top leaves room for the header
        anchors: true,
        // While a dialog is open the browser scrolls it itself; base.css holds the page behind still
        virtualScroll: () => !document.querySelector('dialog[open]'),
      })
      const run = (seconds: number) => lenis.raf(seconds * 1000)

      lenis.on('scroll', ScrollTrigger.update)
      // Before the other animations, so they use the new position in the same frame
      gsap.ticker.add(run, false, true)
      gsap.ticker.lagSmoothing(0)

      const stopOpening = openAtHash(lenis)

      return () => {
        stopOpening()
        gsap.ticker.remove(run)
        gsap.ticker.lagSmoothing(500, 33)
        lenis.destroy()
      }
    })
  })

  return null
}
