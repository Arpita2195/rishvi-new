'use client'

import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { useRef, type ComponentPropsWithoutRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'

gsap.registerPlugin(MotionPathPlugin)

/** Where the shop tiles lie before the scroll tidies them up, relative to their own size. */
const SCATTER = [
  { xPercent: 62, yPercent: 34, rotation: -20 },
  { xPercent: -12, yPercent: -46, rotation: 16 },
  { xPercent: 78, yPercent: -28, rotation: -13 },
]

/** This much of the story plays when the page opens: the shops line up and connect. */
const OPENING = 0.46

/** Pixels of scrolling from there to finished. */
const STORY_LENGTH = 360

export function OrderSceneMotion({ children, ...props }: ComponentPropsWithoutRef<'div'>) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const { one, all } = motionTargets(root)

    gsap.matchMedia().add(media.motion, () => {
      const linesIn = all('lineIn') as unknown as SVGPathElement[]
      const linesOut = all('lineOut') as unknown as SVGPathElement[]

      // On a desktop the scene is already in view at the top of the page, so it starts right there
      const storyStart = () => {
        const top = root.current!.getBoundingClientRect().top + window.scrollY
        return Math.max(0, top - window.innerHeight * 0.78)
      }

      // The scroll position drives the story after its opening, forwards and backwards. Nothing is pinned.
      const story = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } })
      const done = { opening: 0, scroll: 0 }
      const show = () => story.progress(done.opening * OPENING + done.scroll * (1 - OPENING))

      // 1. The scattered shops line up and connect
      all('channel').forEach((channel, i) => {
        story.from(channel, { ...SCATTER[i], duration: 0.3 }, i * 0.04)
      })
      story.fromTo(
        linesIn,
        { strokeDasharray: 1, strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 0.26, stagger: 0.04, ease: 'none' },
        0.16,
      )

      // 2. Orders travel into the flower, which turns while it works
      story
        .from(one('hub'), { scale: 0.84, duration: 0.3 }, 0.1)
        .from(one('flower'), { rotation: -270, duration: 0.8, ease: 'power1.inOut' }, 0.1)
        .fromTo(
          one('ring'),
          { scale: 0.7, autoAlpha: 0.9 },
          { scale: 1.75, autoAlpha: 0, duration: 0.3, ease: 'none', immediateRender: false },
          0.52,
        )

      const travel = (parcels: Element[], lines: SVGPathElement[], at: number) =>
        parcels.forEach((parcel, i) => {
          const start = at + i * 0.05
          story
            .set(parcel, { autoAlpha: 1 }, start)
            .fromTo(
              parcel,
              { motionPath: { path: lines[i], start: 0, end: 0 } },
              { motionPath: { path: lines[i], start: 0, end: 1 }, duration: 0.26, ease: 'none' },
              start,
            )
            .set(parcel, { autoAlpha: 0 }, start + 0.26)
        })
      travel(all('parcelIn'), linesIn, 0.26)
      travel(all('parcelOut'), linesOut, 0.56)

      // 3. The results come alive
      story
        .fromTo(
          linesOut,
          { strokeDasharray: 1, strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 0.24, stagger: 0.04, ease: 'none' },
          0.5,
        )
        .from(all('card'), { scale: 0.92, duration: 0.2, stagger: 0.05 }, 0.66)
        .from(all('bar'), { scaleY: 0.45, duration: 0.2, stagger: 0.025 }, 0.72)
        .from(all('tick'), { scale: 0, duration: 0.14, stagger: 0.04, ease: 'back.out(2)' }, 0.78)
        .from(one('truck'), { xPercent: -170, duration: 0.24 }, 0.78)
        .from(one('road'), { scaleX: 0.3, duration: 0.24 }, 0.78)
        .from(all('flow'), { opacity: 0, duration: 0.06 }, 0.98)

      gsap.to(done, { opening: 1, duration: 1.2, ease: 'power1.inOut', onUpdate: show })
      gsap.to(done, {
        scroll: 1,
        ease: 'none',
        onUpdate: show,
        scrollTrigger: { start: storyStart, end: () => storyStart() + STORY_LENGTH, scrub: true },
      })
    })
  })

  return (
    <div ref={root} {...props}>
      {children}
    </div>
  )
}
