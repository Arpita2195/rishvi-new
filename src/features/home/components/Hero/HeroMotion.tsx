'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { headerHeight } from '@/shared/animation/headerHeight'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'

/** Pixels the hero may fall short of the bottom of the window and still be pinned */
const PIN_SLACK = 24

/**
 * Pinning moves the hero into a wrapper, which would start its CSS entrance again.
 * Script animations survive that move, so any entrance still running continues as one.
 */
function keepEntranceRunning(copy: Element) {
  for (const element of copy.children as HTMLCollectionOf<HTMLElement>) {
    for (const running of element.getAnimations()) {
      const effect = running.effect as KeyframeEffect
      const { duration, delay, fill } = effect.getTiming()
      const copyOfIt = element.animate(effect.getKeyframes(), { duration, delay, fill })
      copyOfIt.currentTime = running.currentTime
    }
    element.style.animation = 'none'
  }
}

/** The scroll effect of the hero. Its text entrance is plain CSS (Hero.module.css). */
export function HeroMotion({ children, ...props }: ComponentPropsWithoutRef<'section'>) {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const { one } = motionTargets(root)
    const hero = root.current!

    // Holding a hero that ends above the bottom of the window would hold white space too.
    // Every value below is a function, so a resize checks this again.
    const fillsWindow = () => hero.offsetHeight >= window.innerHeight - headerHeight() - PIN_SLACK

    keepEntranceRunning(one('copyParallax'))

    gsap.matchMedia().add(media.heroPin, () => {
      // The copy drifts away while the hero is pinned; the video itself never scales
      const scrollTl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: hero,
          // The hero already touches the header here, so it does not move when the pin takes over
          start: () => `top ${headerHeight()}px`,
          end: () => (fillsWindow() ? '+=45%' : '+=0'),
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      scrollTl
        .fromTo(one('overlay'), { opacity: 0.92 }, { opacity: 1 }, 0)
        .fromTo(
          one('copyParallax'),
          { y: 0, autoAlpha: 1 },
          { y: () => (fillsWindow() ? -54 : 0), autoAlpha: () => (fillsWindow() ? 0.14 : 1) },
          0,
        )
    })
  })

  return (
    <section ref={root} {...props}>
      {children}
    </section>
  )
}
