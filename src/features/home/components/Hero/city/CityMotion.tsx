'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Moon, Sun } from 'lucide-react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import styles from './City.module.css'

const isEvening = () => {
  const hour = new Date().getHours()
  return hour < 6 || hour >= 18
}

/** The city follows the visitor's time of day, leans a little with the pointer, and rests while it is out of sight. */
export function CityMotion({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [night, setNight] = useState(false)

  useEffect(() => setNight(isEvening()), [])

  useEffect(() => {
    ref.current?.closest('section')?.toggleAttribute('data-night', night)
  }, [night])

  useEffect(() => {
    const scene = ref.current
    if (!scene) return
    const seen = new IntersectionObserver(([entry]) => scene.toggleAttribute('data-asleep', !entry?.isIntersecting))
    seen.observe(scene)
    return () => seen.disconnect()
  }, [])

  // On phones and tablets the contact buttons would cover services: they wait until the hero is above the bottom corners
  useEffect(() => {
    const section = ref.current?.closest('section')
    if (!section) return
    const corners = new IntersectionObserver(
      ([entry]) => section.toggleAttribute('data-fills-corners', entry?.isIntersecting),
      { rootMargin: '-88% 0px 0px' },
    )
    corners.observe(section)
    return () => corners.disconnect()
  }, [])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(`${media.motion} and ${media.finePointer}`, () => {
        const section = ref.current?.closest('section')
        const layers = ref.current?.querySelectorAll('[data-world]')
        if (!section || !layers) return
        const x = gsap.quickTo(layers, 'x', { duration: 1.2, ease: 'power2.out' })
        const y = gsap.quickTo(layers, 'y', { duration: 1.2, ease: 'power2.out' })
        const move = ({ clientX, clientY }: PointerEvent) => {
          const box = section.getBoundingClientRect()
          x(((clientX - box.left) / box.width - 0.5) * -14)
          y(((clientY - box.top) / box.height - 0.5) * -9)
        }
        section.addEventListener('pointermove', move)
        return () => section.removeEventListener('pointermove', move)
      })
    },
    { scope: ref },
  )

  const Icon = night ? Sun : Moon
  return (
    <div ref={ref} className={className}>
      {children}
      <button type="button" className={styles.switch} aria-label={night ? 'Show the city by day' : 'Show the city by night'} onClick={() => setNight(!night)}>
        <Icon size={20} strokeWidth={2.1} aria-hidden="true" />
      </button>
    </div>
  )
}
