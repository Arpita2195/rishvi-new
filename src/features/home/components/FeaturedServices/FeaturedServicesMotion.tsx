'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/shared/animation/gsap'
import { HEAD_START } from '@/shared/animation/build'
import { media } from '@/shared/animation/media'
import { introReveal } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'

/** Moves the marked part of a drawing once: out and back, or a line that draws itself again. */
function act(card: Element) {
  const timeline = gsap.timeline({ paused: true })
  const out = { duration: 0.45, ease: 'sine.inOut', yoyo: true, repeat: 1 }
  card.querySelectorAll('[data-act="lift"]').forEach(part => timeline.to(part, { y: -11, ...out }, 0))
  card.querySelectorAll('[data-act="swing"]').forEach(part => timeline.to(part, { rotation: 9, svgOrigin: '0 -50', ...out }, 0))
  card.querySelectorAll('[data-act="draw"]').forEach((line, i) =>
    timeline.fromTo(
      line,
      { strokeDasharray: '1 2', strokeDashoffset: 1 - HEAD_START },
      // The offset is a part of 1, which GSAP would round to whole pixels
      { strokeDashoffset: 0, duration: 0.8, ease: 'power1.inOut', immediateRender: false, autoRound: false },
      i * 0.15,
    ),
  )
  return timeline
}

export function FeaturedServicesMotion({ children, ...props }: Readonly<ComponentPropsWithoutRef<'section'>>) {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const { one, all } = motionTargets(root)
    const mm = gsap.matchMedia()

    mm.add({ motion: media.motion, desktop: '(min-width: 1281px)' }, ({ conditions }) => {
      if (!conditions!.motion) return
      const stage = one('stage')
      const cards = all('card')

      introReveal(one('intro'), [one('button')])

      // Each drawing moves for a moment when its card has arrived, and again when a visitor points at the card
      const pending: gsap.core.Tween[] = []
      const stops = cards.map((card, i) => {
        const drawing = act(card)
        const play = () => {
          if (!drawing.isActive()) drawing.restart()
        }
        ScrollTrigger.create({
          trigger: card,
          start: 'center 80%',
          once: true,
          onEnter: () => {
            pending.push(gsap.delayedCall(0.3 + (i % 4) * 0.15, play))
          },
        })
        card.addEventListener('pointerenter', play)
        card.addEventListener('focusin', play)
        return () => {
          card.removeEventListener('pointerenter', play)
          card.removeEventListener('focusin', play)
        }
      })

      if (conditions!.desktop) {
        // Desktop: the arc draws itself while the cards rise into place, centre first
        const arcLine = one('arcLine')
        gsap.set(arcLine, { strokeDasharray: 1, strokeDashoffset: 1 })
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: stage, start: 'top 96%', end: 'top 80%', scrub: true },
          })
          .to(arcLine, { strokeDashoffset: 0, duration: 1 }, 0)
          .from(
            cards,
            {
              y: 60,
              opacity: 0,
              scale: 0.96,
              duration: 0.6,
              stagger: { each: 0.12, from: 'center' },
              ease: 'power3.out',
            },
            0.1,
          )
      } else {
        // Tablet and mobile: lightweight one-time fade-up (no continuous scrubbed SVG stroke on touch)
        cards.forEach(card => {
          gsap.from(card, {
            y: 36,
            opacity: 0,
            duration: 0.45,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: card, start: 'top 96%', once: true },
          })
        })
      }

      return () => {
        pending.forEach(call => call.kill())
        stops.forEach(stop => stop())
      }
    })
  })

  return (
    <section ref={root} {...props}>
      {children}
    </section>
  )
}
