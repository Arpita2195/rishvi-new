'use client'

import { useRef, type CSSProperties, type ReactNode } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'
import { standing, walkingPose, type Pose, type Spot } from './walk'

/** On a lower screen the stairs would be cut off while they are held, so they stand still; the same height as in the CSS. */
const WALK = `${media.motion} and (min-height: 500px)`

/** The widths at which the sizes in the CSS change. */
const SIZES = { wide: '(min-width: 1200px)', phone: '(max-width: 700px)' }

/** Where the stairs' top is on the screen when the walk starts. */
const START = 0.62
/** Room for the sticky header, in pixels. */
const HEADER = 88
/** Where on a level the person walks, as a part of its depth: from its back, and how far its edge is to the right there. */
const GROUND = 16 / 36
const EDGE = 14 / 36
/** The part of the held scroll left at the end, to stand at the top. */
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

/** Marks the step the person is on (data-current) and those not reached yet (data-waiting). */
function markSteps(steps: readonly HTMLElement[], reached: number) {
  steps.forEach((step, i) => {
    step.toggleAttribute('data-waiting', i > reached)
    step.toggleAttribute('data-current', i === reached)
  })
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
 * one footstep). When scrolling stops, the person puts the raised foot down. Returns a function that stops it.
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

  const turn = (next: number, delay = 0) => {
    if (next === direction) return
    direction = next
    gsap.to(facing, { scaleX: next, svgOrigin: '0 0', duration: 0.2, delay, overwrite: true })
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
      // Between two turns of the wheel the person keeps looking down the stairs
      onComplete: turn,
      onCompleteParams: [1, 0.6],
    })
  }

  draw()
  ScrollTrigger.create({
    ...trigger,
    invalidateOnRefresh: true,
    onRefresh: draw,
    onUpdate: ({ progress, direction: scrolled }) => {
      way = scrolled
      let beat = gsap.utils.interpolate(range.first, range.last, progress)
      // The last pause may have taken the person up to one footstep ahead: wait there for the scroll
      if ((beat - state.beat) * way < 0 && Math.abs(beat - state.beat) < 1) beat = state.beat
      if (Math.abs(beat - state.beat) > 0.02) turn(beat > state.beat ? 1 : -1)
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

  // These tweens start while scrolling, so gsap.matchMedia does not know them
  return () => {
    gsap.killTweensOf([state, facing])
    gsap.set(facing, { scaleX: 1, svgOrigin: '0 0' })
  }
}

/** While the visitor scrolls, the levels rise one by one and a person walks up them. */
export function CareerStepsMotion({ trackClassName, className, style, children }: Readonly<Props>) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // The widths rebuild the walk when the sizes change
      mm.add({ motion: WALK, ...SIZES }, ({ conditions }) => {
        if (!conditions?.motion) return
        const { all, one } = motionTargets(root)
        const container = root.current
        const steps = all('step')
        const stairways = all('stairway')
        const climber = one('climber')
        const flag = one('flag')
        const draw = figure(climber)
        const topStep = steps.length - 1
        if (!container || topStep < 1) return

        const strides = Number(getComputedStyle(container).getPropertyValue('--strides'))
        // Footsteps are numbered from the first level; level i starts at its edge.
        const firstBeat = -0.5
        const startStride = strides > 3 ? 1 : 0
        // The next level is up when the person comes to its small stairs, the last three footsteps of a level
        const rising = strides > 3 ? { from: 0.05, time: 0.38 } : { from: -0.15, time: 0.4 }
        const lastBeat = topStep * strides + 1
        const finalBeat = lastBeat + 0.5

        // Cache layout geometry outside render() so scroll frames never trigger forced synchronous reflows
        let metrics = {
          unit: 0,
          riseOnScreen: 0,
          rise: 0,
          stride: 0,
          depth: 0,
          edge: 0,
          groundTop: 0,
          climberHalfW: 0,
          climberLeft: 0,
          climberTop: 0,
        }
        const measure = () => {
          const unit = climber.clientWidth / 80
          if (!unit) {
            metrics.unit = 0
            return
          }
          const riseOnScreen = Number.parseFloat(getComputedStyle(steps[0]!).marginTop) / topStep
          const depth = (steps[0]!.firstElementChild as HTMLElement).offsetHeight
          const climberStyle = getComputedStyle(climber)
          metrics = {
            unit,
            riseOnScreen,
            rise: riseOnScreen / unit,
            stride: steps[0]!.offsetWidth / strides / unit,
            depth,
            edge: (depth * EDGE) / unit,
            groundTop: steps[topStep]!.offsetTop + topStep * riseOnScreen + depth * GROUND,
            climberHalfW: climber.clientWidth / 2,
            climberLeft: Number.parseFloat(climberStyle.left),
            climberTop: Number.parseFloat(climberStyle.top),
          }
        }
        measure()

        const render = (beat: number) => {
          const { unit, riseOnScreen, rise, stride, edge, groundTop, climberHalfW, climberLeft, climberTop } = metrics
          // Not on the page at this moment
          if (!unit) return

          /** Height above the first level at a footstep, small stairs included. */
          const footstep = (index: number): Spot => {
            // Stand with the feet together before the first and after the last footstep.
            if (index < 0) return { x: edge + (startStride + 0.5) * stride + 9, y: 0 }
            if (index > lastBeat) return { x: edge + (startStride + lastBeat + 0.5) * stride - 9, y: -topStep * rise }
            const slot = index + startStride
            const level = Math.floor(slot / strides)
            const small = level < topStep ? Math.max(0, (slot % strides) - (strides - 3)) : 0
            return { x: edge + (slot + 0.5) * stride, y: -(level + small / 3) * rise }
          }

          const index = Math.floor(beat)
          const from = footstep(index)
          const to = footstep(index + 1)
          const body = {
            x: gsap.utils.interpolate(from.x, to.x, beat - index),
            y: gsap.utils.interpolate(from.y, to.y, beat - index),
          }

          // Level i is up before the person reaches the small stairs in front of it.
          const place = (beat + startStride) / strides
          steps.forEach((step, i) => {
            if (i === 0) return
            const up = smooth(clamp01((place - (i - 1) - rising.from) / rising.time))
            step.style.transform = up < 1 ? `translateY(${(1 - up) * i * riseOnScreen}px)` : ''
            const stairway = stairways[i - 1]
            if (stairway) stairway.style.transform = up < 1 ? `translateY(calc(${1 - up} * (100% + 20px)))` : ''
          })
          const open = smooth(clamp01((beat - lastBeat + 1.5) / 1.8))
          flag.style.transform = `scaleY(${open})`
          markSteps(steps, Math.floor((beat + startStride + 0.6) / strides))

          gsap.set(climber, {
            x: body.x * unit - climberHalfW - climberLeft,
            y: groundTop + (body.y - 112) * unit - climberTop,
          })
          draw(walkingPose(beat, body, footstep))
        }

        // Hold the stairs with the floor just above the screen's edge, but never with the flag under the header.
        // On narrow screens, where nothing stands beside them, in the middle.
        const holdAt = () => {
          const room = window.innerHeight - container.offsetHeight
          return Math.max(HEADER, conditions.wide ? room - window.innerHeight * 0.03 : (room + HEADER) / 2)
        }
        const hold = () => {
          container.style.setProperty('--hold-at', `${holdAt()}px`)
          measure()
        }
        const held = () => Number.parseFloat(getComputedStyle(container.parentElement!, '::after').height) || 0
        hold()
        ScrollTrigger.addEventListener('refreshInit', hold)
        const stop = walkWithScroll(
          climber,
          {
            trigger: container.parentElement,
            start: `top ${START * 100}%`,
            end: () => `+=${window.innerHeight * START - holdAt() + held() - REST}`,
          },
          { first: firstBeat, last: finalBeat },
          render,
        )

        // Back to how the server draws it: standing at the top, with the first reason to read
        return () => {
          stop()
          draw(standing)
          gsap.set(climber, { clearProps: 'transform' })
          ScrollTrigger.removeEventListener('refreshInit', hold)
          container.style.removeProperty('--hold-at')
          steps.forEach((step, i) => {
            delete step.dataset.waiting
            step.toggleAttribute('data-current', i === 0)
            step.style.transform = ''
          })
          stairways.forEach((stairway) => (stairway.style.transform = ''))
          flag.style.transform = ''
        }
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
