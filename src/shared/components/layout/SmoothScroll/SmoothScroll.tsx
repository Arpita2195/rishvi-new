'use client'

import Lenis from 'lenis'
import { gsap, ScrollTrigger, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'

/**
 * Lets the page glide after the mouse wheel instead of moving in steps. Touch and keyboard
 * scroll as the browser does. Give something that scrolls by itself data-lenis-prevent.
 */
export function SmoothScroll() {
  useGSAP(() => {
    gsap.matchMedia().add(media.motion, () => {
      const lenis = new Lenis({
        lerp: 0.12,
        // Links to a place on this page; the target's scroll-margin-top leaves room for the header
        anchors: true,
        // The page stays where it is while a dialog is open
        virtualScroll: ({ event }) => {
          if (!document.querySelector('dialog[open]')) return true
          if (event.cancelable && event.type === 'wheel' && !event.ctrlKey) event.preventDefault()
          return false
        },
      })
      const run = (seconds: number) => lenis.raf(seconds * 1000)

      lenis.on('scroll', ScrollTrigger.update)
      // Before the other animations, so they use the new position in the same frame
      gsap.ticker.add(run, false, true)
      gsap.ticker.lagSmoothing(0)

      return () => {
        gsap.ticker.remove(run)
        gsap.ticker.lagSmoothing(500, 33)
        lenis.destroy()
      }
    })
  })

  return null
}
