'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { splitLines } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

export function HeroMotion({ children, ...props }: ComponentPropsWithoutRef<'section'>) {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const { one } = motionTargets(root)
    const hero = root.current!

    gsap.matchMedia().add(media.motion, () => {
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
          { autoAlpha: 0, scale: 1.05 },
          { autoAlpha: 1, scale: 1, duration: 1.25, ease: 'power2.out' },
          0,
        )
        .fromTo(one('kicker'), { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7 }, 0.15)
        .from(split.lines, { yPercent: 108, duration: 0.9, stagger: 0.1, ease: 'power4.out' }, 0.24)
        .fromTo(one('desc'), { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.75 }, 0.56)
        .fromTo(one('cta'), { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7 }, 0.7)

      // Scroll-driven parallax while the hero is pinned
      const scrollTl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: '+=45%',
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      scrollTl
        .fromTo(one('bgParallax'), { yPercent: -2, scale: 1.02 }, { yPercent: 5, scale: 1.15 }, 0)
        .fromTo(one('overlay'), { opacity: 0.25 }, { opacity: 0.4 }, 0)
        .fromTo(one('copyParallax'), { y: 0, autoAlpha: 1 }, { y: -54, autoAlpha: 0.14 }, 0)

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
