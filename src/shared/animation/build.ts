import { gsap, ScrollTrigger } from './gsap'

/** How each kind of part starts; it always ends as drawn. */
const kinds = {
  /** A line that draws itself; needs pathLength={1} and stroke-dasharray: 1 2. */
  draw: { strokeDashoffset: 1.01 },
  /** Appears out of its own centre. */
  pop: { scale: 0, transformOrigin: '50% 50%' },
  /** Grows upwards from its foot. */
  grow: { scaleY: 0, transformOrigin: '50% 100%' },
  /** Fills from left to right. */
  fill: { scaleX: 0, transformOrigin: '0% 50%' },
  /** Moves in from data-x, data-y. */
  move: {},
} as const satisfies Record<string, gsap.TweenVars>

const isKind = (name: string | undefined): name is keyof typeof kinds => name !== undefined && name in kinds

/** A drawing never starts empty: this much of it is there from the beginning. */
export const HEAD_START = 0.35

/**
 * Adds the parts of a drawing to a timeline. In the drawing, data-build is how a part comes in,
 * data-at when and data-span for how long, counted from `start`.
 */
export function addParts(timeline: gsap.core.Timeline, drawing: Element, start = 0) {
  drawing.querySelectorAll<SVGElement>('[data-build]').forEach(part => {
    const { build, at = '0', span = '0.2', x = '0', y = '0' } = part.dataset
    if (!isKind(build)) return
    const duration = Number(span)
    const time = start + Number(at)
    if (build === 'move') {
      timeline.from(part, { x: Number(x), duration }, time)
      // Up and down softly, so parts follow the curved lines they travel along
      if (Number(y)) timeline.from(part, { y: Number(y), duration, ease: 'power1.inOut' }, time)
    } else {
      timeline.from(part, { ...kinds[build], duration }, time)
    }
  })
}

/**
 * Plays a paused timeline once, as soon as a fifth of the drawing is on the screen. It takes a fixed, short
 * time and does not follow the scroll, so a visitor who stops there never sees a half-finished drawing.
 */
export function playWhenSeen(timeline: gsap.core.Timeline, drawing: Element, { from = 0, duration = 0.8 } = {}) {
  const run = gsap.fromTo(
    timeline,
    { progress: from },
    { progress: 1, duration, ease: 'power1.inOut', paused: true, immediateRender: true },
  )
  ScrollTrigger.create({ trigger: drawing, start: 'clamp(20% bottom)', once: true, onEnter: () => run.play() })
}
