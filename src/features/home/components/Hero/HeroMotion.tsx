'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/shared/animation/gsap'
import { headerHeight } from '@/shared/animation/headerHeight'
import { media } from '@/shared/animation/media'
import { splitLines } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

/** Pixels the hero may fall short of the bottom of the window and still be pinned */
const PIN_SLACK = 24

export function HeroMotion({ children, ...props }: ComponentPropsWithoutRef<'section'>) {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const { one } = motionTargets(root)
    const hero = root.current!

    const mm = gsap.matchMedia()

    // Holding a hero that ends above the bottom of the window would hold white space too.
    // Every value below is a function, so a resize checks this again.
    const fillsWindow = () => hero.offsetHeight >= window.innerHeight - headerHeight() - PIN_SLACK

    mm.add(media.heroPin, () => {
      // The copy drifts away while the hero is pinned; the video itself never scales
      const scrollTl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: hero,
          // Same line the intro ends on, so the hero does not move when the pin takes over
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
        .fromTo(one('copyParallax'), { y: 0, autoAlpha: 1 }, { y: () => (fillsWindow() ? -54 : 0), autoAlpha: () => (fillsWindow() ? 0.14 : 1) }, 0)
    })

    mm.add(media.motion, () => {
      const split = splitLines(one('heading'))

      // Paused until the hero scrolls into view, because the intro covers the first screen
      const entrance = gsap.timeline({
        paused: true,
        defaults: { ease: 'power3.out' },
        onComplete: () => split.revert(),
      })

      entrance
        .fromTo(
          one('bgIntro'),
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 1.25, ease: 'power2.out' },
          0,
        )
        .fromTo(one('kicker'), { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7 }, 0.15)
        .from(split.lines, { yPercent: 108, duration: 0.9, stagger: 0.1, ease: 'power4.out' }, 0.24)
        .fromTo(one('desc'), { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.75 }, 0.56)
        .fromTo(one('cta'), { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7 }, 0.7)

      // Created after the pin, so its start position includes the pin spacer
      ScrollTrigger.create({
        trigger: hero,
        start: 'top 85%',
        once: true,
        onEnter: () => entrance.play(),
      })
    })
  })

  return (
    <section ref={root} {...props}>
      {children}
    </section>
  )
}
