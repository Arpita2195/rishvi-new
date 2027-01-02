'use client'

import type Lenis from 'lenis'
import { useEffect } from 'react'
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
  useEffect(() => {
    const query = window.matchMedia(`${media.motion} and ${media.finePointer}`)
    let cancelled = false
    let destroy: (() => void) | undefined

    const sync = () => {
      if (!query.matches) {
        destroy?.()
        destroy = undefined
        return
      }
      if (destroy) return
      void Promise.all([import('lenis'), import('@/shared/animation/gsap')]).then(
        ([{ default: LenisCtor }, { gsap, ScrollTrigger }]) => {
          if (cancelled || !query.matches || destroy) return
          const dialogs = document.getElementsByTagName('dialog')
          const lenis = new LenisCtor({
            lerp: 0.1,
            // Only let overflowing inner boxes (like a long textarea message) scroll themselves; never trap the page when there is no overflow.
            allowNestedScroll: true,
            // Links to a place on this page; the target's scroll-margin-top leaves room for the header
            anchors: true,
            // While a dialog is open the browser scrolls it itself; base.css holds the page behind still
            virtualScroll: () => {
              for (let i = 0; i < dialogs.length; i++) {
                if (dialogs[i].open) return false
              }
              return true
            },
          })
          const run = (seconds: number) => lenis.raf(seconds * 1000)

          lenis.on('scroll', ScrollTrigger.update)
          // Before the other animations, so they use the new position in the same frame
          gsap.ticker.add(run, false, true)

          const stopOpening = openAtHash(lenis)
          let refreshTimer: ReturnType<typeof setTimeout> | undefined
          const refresh = () => {
            clearTimeout(refreshTimer)
            refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 120)
          }
          window.addEventListener('load', refresh)
          document.fonts?.ready.then(() => {
            if (!cancelled) refresh()
          })

          destroy = () => {
            stopOpening()
            clearTimeout(refreshTimer)
            window.removeEventListener('load', refresh)
            gsap.ticker.remove(run)
            lenis.destroy()
          }
        },
      )
    }

    sync()
    query.addEventListener('change', sync)
    return () => {
      cancelled = true
      query.removeEventListener('change', sync)
      destroy?.()
    }
  }, [])

  return null
}
