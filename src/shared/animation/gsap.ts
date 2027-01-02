'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

// The one place where core GSAP plugins are registered. Import GSAP from here.
// Feature-only plugins (e.g. MotionPathPlugin) are registered where used to keep shared bundles lean.
gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

/**
 * Works around a fault in ScrollTrigger 3 that left the whole page blank. A new trigger first refreshes the ones
 * still waiting; when a visitor has already scrolled past a `once` trigger, that one removes itself in the middle
 * of the loop, and the loop then reads past the end of the list. Refreshed here first, one by one, none is waiting.
 * Guarded against re-entrancy so nested trigger creation during refresh never loops redundantly.
 */
const triggers = ScrollTrigger.prototype as unknown as { init: (...args: unknown[]) => void }
const init = triggers.init
let flushing = false
triggers.init = function (...args) {
  if (!flushing) {
    flushing = true
    try {
      ScrollTrigger.getAll().forEach(trigger => trigger.end || trigger.refresh())
    } finally {
      flushing = false
    }
  }
  init.apply(this, args)
}

let refreshTimer: ReturnType<typeof setTimeout> | undefined

/** Coalesces rapid UI/font/tab layout changes into one ScrollTrigger.refresh() pass. */
export function scheduleRefresh(delay = 120) {
  clearTimeout(refreshTimer)
  refreshTimer = setTimeout(() => ScrollTrigger.refresh(), delay)
}

export { gsap, ScrollTrigger, SplitText, useGSAP }
