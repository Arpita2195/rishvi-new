'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { headerHeight } from '@/shared/animation/headerHeight'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'
import { glideToHero } from './glideToHero'

export function IntroMotion({ children, ...props }: ComponentPropsWithoutRef<'section'>) {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const { one, all } = motionTargets(root)
    const section = root.current!
    const curtain = one('curtain')
    const ambientBlue = one('ambientBlue')
    const ambientViolet = one('ambientViolet')
    const halo = one('halo')
    const logoGroup = one('logoGroup')
    const iconWrap = one('iconWrap')
    const tagline = one('tagline')
    const bigTypeTrack = one('bigTypeTrack')
    // The scroll effect moves these outer layers, so it never fights the opening animation
    const lights = one('lights')
    const bigTypeLayer = one('bigTypeLayer')
    const logoStage = one('logoStage')
    const quadrants = all('iconQ')
    const letterSlices = all('letterSlice')
    const bigLetters = all('bigLetter')

    gsap.matchMedia().add({ motion: media.motion, desktop: '(min-width: 769px)' }, ({ conditions }) => {
      const { motion, desktop } = conditions!
      if (!motion) return

      // Ambient lighting subtle atmospheric drift
      gsap.to(ambientBlue, {
        xPercent: 7,
        yPercent: 5,
        scale: 1.07,
        duration: 7.0,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      })

      gsap.to(ambientViolet, {
        xPercent: -7,
        yPercent: -5,
        scale: 1.07,
        duration: 8.2,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      })

      // Initial cinematic progressive reveal of the ORIGINAL colored RISHVI logo
      // followed by dynamic oversized typography sweep
      const introTl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      })

      const qOffsets = [
        { x: -24, y: -18, rotation: -10 },
        { x: 24, y: -18, rotation: 10 },
        { x: -24, y: 18, rotation: 10 },
        { x: 24, y: 18, rotation: -10 },
      ]

      introTl
        // 1. Soft radial illumination builds behind the center stage
        .fromTo(
          halo,
          { autoAlpha: 0, scale: 0.72 },
          { autoAlpha: 1, scale: 1, duration: 0.8, ease: 'power2.out' },
          0,
        )
        // 2. Blue-purple geometric icon unveils cleanly quadrant by quadrant
        .fromTo(
          quadrants,
          {
            x: (i: number) => qOffsets[i]?.x ?? 0,
            y: (i: number) => qOffsets[i]?.y ?? 0,
            rotation: (i: number) => qOffsets[i]?.rotation ?? 0,
            scale: 0.68,
            autoAlpha: 0,
          },
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            autoAlpha: 1,
            duration: 0.75,
            stagger: 0.05,
            ease: 'expo.out',
          },
          0.05,
        )
        .fromTo(iconWrap, { scale: 1.08 }, { scale: 1, duration: 0.8, ease: 'power3.out' }, 0.1)
        // 3. Original colored RISHVI wordmark letters unveil sequentially via mask + rise
        .fromTo(
          letterSlices,
          {
            y: 26,
            scale: 0.94,
            autoAlpha: 0,
          },
          {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            duration: 0.6,
            stagger: 0.045,
            ease: 'expo.out',
          },
          0.35,
        )
        // 4. Original HYPER COMMERCE tagline wipes smoothly into view as final detail
        .fromTo(
          tagline,
          {
            clipPath: 'inset(64.3% 100% 0% 35.4%)',
            y: 10,
            autoAlpha: 0,
          },
          {
            clipPath: 'inset(64.3% 0% 0% 35.4%)',
            y: 0,
            autoAlpha: 1,
            duration: 0.5,
            ease: 'power3.out',
          },
          0.75,
        )
        // 5. Dynamic oversized RISHVI typography enters & sweeps horizontally
        .fromTo(
          bigTypeTrack,
          {
            xPercent: desktop ? 32 : 20,
            autoAlpha: 0,
          },
          {
            xPercent: desktop ? -4 : -2,
            autoAlpha: 1,
            duration: 1.3,
            ease: 'power3.out',
          },
          0.2,
        )
        .fromTo(
          bigLetters,
          {
            yPercent: 108,
            scaleY: 1.16,
          },
          {
            yPercent: 0,
            scaleY: 1,
            duration: 0.85,
            stagger: 0.045,
            ease: 'expo.out',
          },
          0.22,
        )
        // Gentle visual interaction: centered logo lifts subtly as typography glides behind
        .to(
          logoGroup,
          {
            scale: 1.03,
            duration: 0.7,
            ease: 'power2.out',
          },
          0.8,
        )

      // ScrollTrigger: temporarily pins Intro while original Hero underneath glides into view
      const scrollTl: gsap.core.Timeline = gsap.timeline({
        defaults: { ease: 'none' },
        onUpdate: () => {
          section.style.visibility = scrollTl.progress() === 1 ? 'hidden' : 'visible'
        },
        scrollTrigger: {
          trigger: section,
          start: () => `top ${headerHeight()}px`,
          end: () => `+=${section.offsetHeight}`,
          pin: true,
          pinSpacing: false,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: self => {
            curtain.style.pointerEvents = self.progress > 0.55 ? 'none' : 'auto'
          },
        },
      })

      scrollTl
        // Oversized RISHVI typography sweeps horizontally off-stage left
        .to(
          bigTypeLayer,
          {
            xPercent: desktop ? -64 : -46,
            autoAlpha: 0,
            duration: 0.45,
          },
          0,
        )
        // Centered colored logo lifts softly & fades cleanly
        .to(
          logoStage,
          {
            y: -32,
            scale: 1.01,
            autoAlpha: 0,
            duration: 0.36,
          },
          0.08,
        )
        // Ambient lighting & midnight navy curtain lift cleanly to unveil exact original Hero below
        .to(
          lights,
          {
            autoAlpha: 0,
            scale: 1.12,
            duration: 0.45,
          },
          0.18,
        )
        .fromTo(
          curtain,
          { clipPath: 'inset(0% 0% 0% 0%)' },
          // Ends together with the scroll, so no gap opens between the curtain and the hero
          { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.72 },
          0.28,
        )

      // Once the logo is complete, the page moves on to the hero by itself
      return glideToHero(introTl, () => scrollTl.scrollTrigger!.end)
    })
  })

  return (
    <section ref={root} {...props}>
      {children}
    </section>
  )
}
