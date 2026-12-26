'use client'

import { useRef, type CSSProperties, type ReactNode } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'
import { walkingPose, type Pose, type Spot } from './walk'

/** The same width at which the CSS turns the list into a staircase. */
const WIDE = '(min-width: 1200px)'
const NARROW = '(max-width: 1199.98px)'

/** Where the stairs' top is on the screen when the walk starts. */
const START = 0.62
/** Room for the sticky header, in pixels. */
const HEADER = 88
/** Footsteps on each level; the small stairs in the CSS are one footstep wide. */
const STRIDES = 6
/** The levels lean to the right: at walking depth their edge is this much further right. */
const EDGE = 14
/** Scrolling, in pixels, while the stairs are held in place. Equal to the height of .track::after in the CSS. */
const HOLD = 2200
/** The part of it left at the end, to stand at the top. */
const REST = 160

interface Props {
  /** The box in which the stairs are held in place. */
  trackClassName?: string
  className?: string
  style?: CSSProperties
  children: ReactNode
}

const clamp01 = gsap.utils.clamp(0, 1)
const smooth = (t: number) => t * t * (3 - 2 * t)

/** Marks the steps the person has not reached yet (data-waiting). */
function markWaiting(steps: readonly HTMLElement[], reached: number) {
  steps.forEach((step, i) => step.toggleAttribute('data-waiting', i > reached))
}

/** Returns a function that puts the parts of the drawn person into a pose. */
function figure(climber: HTMLElement) {
  const part = (name: string) => climber.querySelector<SVGElement>(`[data-part="${name}"]`)
  const paths = ['nearLeg', 'farLeg', 'nearArm', 'farArm'] as const
  const placed = ['nearShoe', 'farShoe', 'nearHand', 'farHand', 'body'] as const
  const elements = new Map([...paths, ...placed].map((name) => [name, part(name)]))
  return (pose: Pose) => {
    paths.forEach((name) => elements.get(name)?.setAttribute('d', pose[name]))
    placed.forEach((name) => elements.get(name)?.setAttribute('transform', pose[name]))
  }
}

/**
 * Follows the scroll position with a walk. `render` draws the scene at a beat (one beat is
 * one footstep). When scrolling stops, the person puts the raised foot down.
 */
function walkWithScroll(
  climber: HTMLElement,
  trigger: ScrollTrigger.StaticVars,
  range: { first: number; last: number },
  render: (beat: number) => void,
) {
  const state = { beat: range.first }
  const facing = climber.querySelector('[data-part="facing"]')
  let direction = 1

  const turn = (next: number) => {
    if (next === direction) return
    direction = next
    gsap.to(facing, { scaleX: next, svgOrigin: '0 0', duration: 0.2, overwrite: true })
  }
  /** 1 while scrolling down, -1 while scrolling up. */
  let way = 1

  const draw = () => render(state.beat)
  // When scrolling stops, put the raised foot down: both are down halfway between two beats.
  // Always onwards, or the person would slide back a little at every pause.
  const settle = () => {
    const beat = gsap.utils.clamp(
      range.first,
      range.last,
      (way > 0 ? Math.ceil(state.beat - 0.5) : Math.floor(state.beat - 0.5)) + 0.5,
    )
    gsap.to(state, {
      beat,
      duration: 0.35,
      ease: 'sine.out',
      overwrite: true,
      onUpdate: draw,
      onComplete: turn,
      onCompleteParams: [1],
    })
  }

  draw()
  return ScrollTrigger.create({
    ...trigger,
    invalidateOnRefresh: true,
    onRefresh: draw,
    onUpdate: ({ progress, direction: scrolled }) => {
      way = scrolled
      let beat = gsap.utils.interpolate(range.first, range.last, progress)
      // The last pause may have taken the person up to one footstep ahead: wait there for the scroll
      if ((beat - state.beat) * way < 0 && Math.abs(beat - state.beat) < 1) beat = state.beat
      if (Math.abs(beat - state.beat) > 0.6) turn(beat > state.beat ? 1 : -1)
      // Fingers and keys can scroll in jumps; a short glide turns them into steps.
      gsap.to(state, {
        beat,
        duration: 0.2,
        ease: 'power1.out',
        overwrite: true,
        onUpdate: draw,
        onComplete: settle,
      })
    },
  })
}

/** While the visitor scrolls, the levels rise one by one and a person walks up them. */
export function CareerStepsMotion({ trackClassName, className, style, children }: Props) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(`${media.motion} and ${WIDE}`, () => {
        const { all, one } = motionTargets(root)
        const container = root.current
        const steps = all('step')
        const stairways = all('stairway')
        const climber = one('climber')
        const flag = one('flag')
        const draw = figure(climber)
        const topStep = steps.length - 1
        if (!container || topStep < 1) return

        // Footsteps are numbered from the first level; level i starts at its edge.
        const firstBeat = -0.5
        const startStride = 1
        const lastBeat = topStep * STRIDES + 1
        const finalBeat = lastBeat + 0.5

        const render = (beat: number) => {
          const width = steps[0]!.offsetWidth
          const rise = parseFloat(getComputedStyle(steps[0]!).marginTop) / topStep
          const stride = width / STRIDES

          /** Height above the first level at a footstep, small stairs included. */
          const footstep = (index: number): Spot => {
            // Stand with the feet together before the first and after the last footstep.
            if (index < 0) return { x: EDGE + (startStride + 0.5) * stride + 9, y: 0 }
            if (index > lastBeat) return { x: EDGE + (startStride + lastBeat + 0.5) * stride - 9, y: -topStep * rise }
            const slot = index + startStride
            const level = Math.floor(slot / STRIDES)
            const small = level < topStep ? Math.max(0, (slot % STRIDES) - (STRIDES - 3)) : 0
            return { x: EDGE + (slot + 0.5) * stride, y: -(level + small / 3) * rise }
          }

          const index = Math.floor(beat)
          const from = footstep(index)
          const to = footstep(index + 1)
          const body = {
            x: gsap.utils.interpolate(from.x, to.x, beat - index),
            y: gsap.utils.interpolate(from.y, to.y, beat - index),
          }

          // Level i is up before the person reaches the small stairs in front of it.
          const place = (beat + startStride) / STRIDES
          steps.forEach((step, i) => {
            if (i === 0) return
            const up = smooth(clamp01((place - (i - 1) - 0.05) / 0.38))
            step.style.transform = up < 1 ? `translateY(${(1 - up) * i * rise}px)` : ''
            const stairway = stairways[i - 1]
            if (stairway) stairway.style.transform = up < 1 ? `translateY(calc(${1 - up} * (100% + 20px)))` : ''
          })
          const open = smooth(clamp01((beat - lastBeat + 1.5) / 1.8))
          flag.style.transform = `scaleY(${open})`
          markWaiting(steps, Math.floor((beat + startStride + 0.6) / STRIDES))

          const groundTop = steps[topStep]!.offsetTop + topStep * rise + 16
          gsap.set(climber, {
            x: body.x - climber.clientWidth / 2 - parseFloat(getComputedStyle(climber).left),
            y: groundTop + body.y - 112 - parseFloat(getComputedStyle(climber).top),
          })
          draw(walkingPose(beat, body, footstep))
        }

        // Hold the stairs with the floor just above the screen's edge, but never with the flag under the header.
        const holdAt = () => Math.max(HEADER, window.innerHeight * 0.97 - container.offsetHeight)
        const hold = () => container.style.setProperty('--hold-at', `${holdAt()}px`)
        hold()
        ScrollTrigger.addEventListener('refreshInit', hold)
        walkWithScroll(
          climber,
          {
            trigger: container.parentElement,
            start: `top ${START * 100}%`,
            end: () => `+=${window.innerHeight * START - holdAt() + HOLD - REST}`,
          },
          { first: firstBeat, last: finalBeat },
          render,
        )

        return () => {
          ScrollTrigger.removeEventListener('refreshInit', hold)
          container.style.removeProperty('--hold-at')
          steps.forEach((step) => {
            step.removeAttribute('data-waiting')
            step.style.transform = ''
          })
          stairways.forEach((stairway) => (stairway.style.transform = ''))
          flag.style.transform = ''
        }
      })

      mm.add(`${media.motion} and ${NARROW}`, () => {
        const { all, one } = motionTargets(root)
        const container = root.current
        const steps = all('step')
        const climber = one('climber')
        const path = one('path')
        const draw = figure(climber)
        if (!container) return

        const beats = steps.length * 6 + 0.5
        const footstep = (index: number): Spot => ({ x: index * 24, y: 0 })
        const render = (beat: number) => {
          const progress = clamp01(beat / beats)
          const distance = container.offsetHeight - climber.clientHeight - 12
          gsap.set(climber, { y: (progress - 1) * distance })
          gsap.set(path, { scaleY: progress })
          draw(walkingPose(beat, { x: beat * 24, y: 0 }, footstep))
          const reached = progress * container.offsetHeight
          markWaiting(steps, steps.findLastIndex((step) => step.offsetTop <= reached))
        }
        walkWithScroll(
          climber,
          { trigger: container, start: 'top 55%', end: 'bottom 60%' },
          { first: 0.5, last: beats },
          render,
        )

        return () => steps.forEach((step) => step.removeAttribute('data-waiting'))
      })
    },
    { scope: root },
  )

  return (
    <div className={trackClassName}>
      <div ref={root} className={className} style={style}>
        {children}
      </div>
    </div>
  )
}
