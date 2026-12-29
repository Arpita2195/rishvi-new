import type { gsap } from '@/shared/animation/gsap'

type Timeline = gsap.core.Timeline

interface When {
  at: number
  until: number
  x: number
  y: number
  from: number
}

/** The first moments of each round, in which everything goes back softly to where the story begins. */
const RESET = 0.5

const acts = {
  /** Is not there until then. */
  show(story: Timeline, part: Element, { at }: When) {
    story.to(part, { opacity: 0, duration: RESET }, 0).to(part, { opacity: 1, duration: 0.4 }, at)
  },
  /** Is there only for a while, and not in the finished drawing. */
  during(story: Timeline, part: Element, { at, until }: When) {
    story.to(part, { opacity: 1, duration: 0.4 }, at).to(part, { opacity: 0, duration: 0.3 }, until)
  },
  /** Comes in from another place. */
  move(story: Timeline, part: Element, { at, x, y }: When) {
    story
      .to(part, { opacity: 0, duration: RESET * 0.8 }, 0)
      .set(part, { x, y }, RESET * 0.8)
      .set(part, { opacity: 1 }, at)
      .to(part, { x: 0, y: 0, duration: 0.9, ease: 'power2.inOut' }, at)
  },
  /** Slides there and stays in sight all the time. */
  slide(story: Timeline, part: Element, { at, x, y }: When) {
    story.to(part, { x, y, duration: RESET }, 0).to(part, { x: 0, y: 0, duration: 0.6, ease: 'power2.inOut' }, at)
  },
  /** Grows to its height. */
  grow(story: Timeline, part: Element, { at, from }: When) {
    const foot = { transformOrigin: '50% 100%' }
    story.to(part, { scaleY: from, duration: RESET, ...foot }, 0).to(part, { scaleY: 1, duration: 0.7, ...foot }, at)
  },
  /** Is lifted a little while it is its turn. */
  lift(story: Timeline, part: Element, { at, until }: When) {
    story.to(part, { y: -6, duration: 0.4 }, at).to(part, { y: 0, duration: 0.5 }, until)
  },
  /** Is pressed like a button. */
  press(story: Timeline, part: Element, { at }: When) {
    const middle = { transformOrigin: '50% 50%' }
    story.to(part, { scale: 0.92, duration: 0.14, ...middle }, at).to(part, { scale: 1, duration: 0.24, ...middle }, at + 0.16)
  },
  /** A dot that travels along a line, once. */
  run(story: Timeline, part: Element, { at }: When) {
    const dot = part.firstElementChild
    story
      .fromTo(dot, { strokeDashoffset: 0 }, { strokeDashoffset: -1, duration: 0.8, ease: 'power1.inOut', immediateRender: false }, at)
      .to(part, { opacity: 1, duration: 0.15 }, at)
      .to(part, { opacity: 0, duration: 0.15 }, at + 0.68)
  },
}

export type ActName = keyof typeof acts

const isAct = (name: string | undefined): name is ActName => name !== undefined && name in acts

/** Adds all parts of a drawing that say what they do (Act) to the story. */
export function addActs(story: Timeline, drawing: Element) {
  drawing.querySelectorAll<SVGElement>('[data-act]').forEach(part => {
    const { act, at, until, x, y, from } = part.dataset
    if (!isAct(act)) return
    const number = (value: string | undefined, other = 0) => (value === undefined ? other : Number(value))
    acts[act](story, part, { at: number(at), until: number(until, number(at) + 1), x: number(x), y: number(y), from: number(from, 0.3) })
  })
}
