'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

// The one place where GSAP plugins are registered. Import GSAP from here.
gsap.registerPlugin(useGSAP, MotionPathPlugin, ScrollTrigger, SplitText)

/**
 * Works around a fault in ScrollTrigger 3 that left the whole page blank. A new trigger first refreshes the ones
 * still waiting; when a visitor has already scrolled past a `once` trigger, that one removes itself in the middle
 * of the loop, and the loop then reads past the end of the list. Refreshed here first, one by one, none is waiting.
 */
const triggers = ScrollTrigger.prototype as unknown as { init: (...args: unknown[]) => void }
const init = triggers.init
triggers.init = function (...args) {
  ScrollTrigger.getAll().forEach(trigger => trigger.end || trigger.refresh())
  init.apply(this, args)
}

export { gsap, ScrollTrigger, SplitText, useGSAP }
