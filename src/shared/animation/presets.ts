import { gsap, SplitText } from './gsap'

type Target = gsap.TweenTarget

/** Clears what a finished reveal leaves behind, so CSS hover effects keep working. */
export const CLEAR_REVEAL = 'transform,opacity,visibility'

/** Splits a heading into masked lines. Call revert() when the reveal is done. */
export function splitLines(heading: Element) {
  return SplitText.create(heading, { type: 'lines', mask: 'lines' })
}

interface FadeUp {
  target: Target
  y: number
  duration: number
  at: number
}

interface HeadingRevealOptions {
  trigger: Element
  start?: string
  kicker: Omit<FadeUp, 'at'>
  heading: { target: Element; at: number; duration?: number }
  /** Text and buttons that fade up after the heading. */
  then?: FadeUp[]
}

/** The section intro: kicker fades up, heading lines slide up, the rest follows. */
export function headingReveal({
  trigger,
  start = 'top 84%',
  kicker,
  heading,
  then = [],
}: HeadingRevealOptions) {
  const split = splitLines(heading.target)

  const timeline = gsap.timeline({
    defaults: { ease: 'power3.out' },
    scrollTrigger: { trigger, start, once: true },
    onComplete: () => split.revert(),
  })

  timeline
    .from(
      kicker.target,
      { y: kicker.y, autoAlpha: 0, duration: kicker.duration, clearProps: CLEAR_REVEAL },
      0,
    )
    .from(split.lines, { yPercent: 105, duration: heading.duration ?? 0.75, stagger: 0.09 }, heading.at)

  for (const { target, y, duration, at } of then) {
    timeline.from(target, { y, autoAlpha: 0, duration, clearProps: CLEAR_REVEAL }, at)
  }

  return timeline
}

/** Endless gentle back-and-forth movement. */
export function float(target: Target, vars: gsap.TweenVars) {
  return gsap.to(target, { yoyo: true, repeat: -1, ease: 'sine.inOut', ...vars })
}
