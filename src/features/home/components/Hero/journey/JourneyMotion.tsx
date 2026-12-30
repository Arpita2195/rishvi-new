'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import styles from './Journey.module.css'

/** One parcel goes from the shop to the customer; one thing moves at a time, and then the scene rests with the parcel at the door. */
function travel(journey: Element) {
  const get = (name: string) => journey.querySelector<SVGGElement>(`[data-traveller="${name}"]`)
  const [order, goods, van, doorstep] = [get('order'), get('goods'), get('van'), get('doorstep')]
  if (!order || !goods || !van || !doorstep) return
  /** All stops at one speed, as steps for GSAP. */
  const way = (element: SVGGElement, duration: number) => {
    const stops = (element.dataset.way ?? '').split(' ').map(stop => stop.split(',').map(Number))
    const lengths = stops.map(([x = 0, y = 0], i) => Math.hypot(x - (stops[i - 1]?.[0] ?? 0), y - (stops[i - 1]?.[1] ?? 0)))
    const total = lengths.reduce((sum, length) => sum + length, 0)
    return {
      keyframes: stops.map(([x, y], i) => ({ x, y, duration: (duration * (lengths[i] ?? 0)) / total, ease: 'none' })),
      ease: 'power1.inOut',
    }
  }
  return gsap
    .timeline({ delay: 1.6, defaults: { ease: 'power1.inOut' } })
    .to(order, way(order, 4))
    .set(order, { opacity: 0 })
    .set(goods, { opacity: 1 }, '+=0.3')
    .to(goods, way(goods, 2.4))
    .to(goods, { opacity: 0, duration: 0.3 })
    .to(van, way(van, 1.8), '+=0.2')
    .to(doorstep, { opacity: 1, duration: 0.5 })
}

/** Day or night as the visitor likes, and the journey, which stops while it is out of sight. */
export function JourneyMotion({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [night, setNight] = useState(false)

  useEffect(() => {
    ref.current?.closest('section')?.toggleAttribute('data-night', night)
  }, [night])

  // On small screens the contact buttons wait until the hero is above the bottom corners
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
      const scene = ref.current
      if (!scene) return
      const mm = gsap.matchMedia()
      // Again when the window changes between the two drawings, of which only one shows
      const start = () => {
        const journey = [...scene.querySelectorAll('[data-journey]')].find(element => element.getClientRects().length)
        const timeline = journey && travel(journey)
        if (!timeline) return
        const seen = new IntersectionObserver(([entry]) => timeline.paused(!entry?.isIntersecting))
        seen.observe(scene)
        return () => seen.disconnect()
      }
      mm.add(`${media.motion} and (min-width: 601px)`, start)
      mm.add(`${media.motion} and (max-width: 600px)`, start)
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className={className}>
      {children}
      <div className={styles.light} role="group" aria-label="Light in the picture">
        <button type="button" aria-pressed={!night} onClick={() => setNight(false)}>Day</button>
        <button type="button" aria-pressed={night} onClick={() => setNight(true)}>Night</button>
      </div>
    </div>
  )
}
