'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'

interface Props {
  className?: string
  children: ReactNode
}

/**
 * Builds the scene platform by platform while the visitor scrolls, and marks the
 * matching list item (data-motion="step") as active. Afterwards parcels keep moving.
 */
export function WhyUsMotion({ className, children }: Props) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(media.motion, () => {
        const { all, one } = motionTargets(root)
        const scene = one('scene')
        const steps = all('step')
        const tracks = all('track')
        const trackBeds = all('trackBed')
        const parcels = all('parcel')

        const flow = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.6 })
        parcels.forEach((parcel, i) => {
          const x = Number(parcel.dataset.x)
          const y = Number(parcel.dataset.y)
          flow
            .fromTo(parcel, { x: -x, y: -y }, { x, y, duration: 1.6, ease: 'sine.inOut' }, i * 1.5)
            .fromTo(parcel, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: 'none' }, i * 1.5)
            .to(parcel, { autoAlpha: 0, duration: 0.3, ease: 'none' }, i * 1.5 + 1.3)
        })
        gsap.set(parcels, { autoAlpha: 0 })

        let built = false
        let inView = false
        const updateFlow = () => {
          if (built && inView) flow.play()
          else flow.pause()
        }

        const build = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: { trigger: scene, start: 'top 98%', end: 'center 90%', scrub: true },
          onUpdate: () => {
            const time = build.time()
            steps.forEach((step, i) => step.toggleAttribute('data-active', time > i + 0.35))

            const done = build.progress() > 0.98
            if (done === built) return
            built = done
            if (!done) {
              flow.pause(0)
              gsap.set(parcels, { autoAlpha: 0 })
            }
            updateFlow()
          },
        })

        // Each platform takes one second of the timeline.
        all('platform').forEach((platform, i) => {
          const find = (name: string) => platform.querySelectorAll<SVGElement>(`[data-motion="${name}"]`)

          build
            .from(platform, { y: 70, duration: 0.4 }, i)
            .from(platform, { autoAlpha: 0, duration: 0.2, ease: 'none' }, i)
            .from(find('piece'), { y: -60, duration: 0.35, stagger: 0.1 }, i + 0.22)
            .from(find('piece'), { autoAlpha: 0, duration: 0.15, stagger: 0.1, ease: 'none' }, i + 0.22)

          const rising = find('bar')
          if (rising.length > 0) {
            build.from(
              rising,
              { y: (_, bar: SVGElement) => Number(bar.dataset.rise), duration: 0.4, stagger: 0.08 },
              i + 0.2,
            )
          }
          const lines = find('line')
          if (lines.length > 0) {
            build.fromTo(
              lines,
              { strokeDashoffset: 1 },
              { strokeDashoffset: 0, duration: 0.3, stagger: 0.06, ease: 'none' },
              i + 0.55,
            )
          }
          const dots = find('dot')
          if (dots.length > 0) {
            build.from(dots, { autoAlpha: 0, duration: 0.08, stagger: 0.08, ease: 'none' }, i + 0.55)
          }

          const track = tracks[i]
          const bed = trackBeds[i]
          if (track && bed) {
            build
              .from(bed, { autoAlpha: 0, duration: 0.15, ease: 'none' }, i + 0.7)
              .fromTo(track, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.3, ease: 'none' }, i + 0.75)
          }
        })

        ScrollTrigger.create({
          trigger: scene,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: ({ isActive }) => {
            inView = isActive
            updateFlow()
          },
        })

        return () => steps.forEach((step) => step.removeAttribute('data-active'))
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}
