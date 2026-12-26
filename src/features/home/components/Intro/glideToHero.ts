import { gsap } from '@/shared/animation/gsap'

/** Seconds the finished logo stays on screen before the page moves on */
const HOLD = 0.4
const GLIDE_DURATION = 0.9

/** Anything the visitor does that means they want to be in control */
const TAKE_OVER = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const

/** Once per page load: never again after it has run or the visitor has taken over */
let settled = false

/**
 * Scrolls from the intro to the hero after `intro` has finished playing, which also
 * plays the scroll-driven curtain. Stops for good as soon as the visitor does anything.
 * Returns the clean-up function.
 */
export function glideToHero(intro: gsap.core.Timeline, getTarget: () => number) {
  if (window.location.hash || window.scrollY > 2) settled = true
  if (settled) return

  const position = { y: 0 }
  let expectedY = 0

  const removeListeners = () => {
    TAKE_OVER.forEach(name => window.removeEventListener(name, stop))
    window.removeEventListener('scroll', onScroll)
  }

  const glide = gsap.to(position, {
    y: getTarget,
    duration: GLIDE_DURATION,
    ease: 'power2.inOut',
    paused: true,
    onUpdate: () => {
      expectedY = position.y
      // 'instant' overrides the smooth scrolling set in the stylesheet
      window.scrollTo({ top: position.y, behavior: 'instant' })
    },
    onComplete: removeListeners,
  })

  const wait = gsap.delayedCall(intro.duration() + HOLD, () => {
    if (document.hidden || window.scrollY > 2) {
      stop()
      return
    }
    settled = true
    glide.play()
  })

  function stop() {
    settled = true
    wait.kill()
    glide.kill()
    removeListeners()
  }

  // The glide causes scroll events too, so only a position it did not set counts
  function onScroll() {
    if (Math.abs(window.scrollY - expectedY) > 3) stop()
  }

  TAKE_OVER.forEach(name => window.addEventListener(name, stop, { passive: true }))
  window.addEventListener('scroll', onScroll, { passive: true })

  return () => {
    wait.kill()
    glide.kill()
    removeListeners()
  }
}
