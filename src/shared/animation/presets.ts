import { gsap, ScrollTrigger, SplitText } from './gsap'

type Target = gsap.TweenTarget

/**
 * Entrances hide with opacity and not autoAlpha: that also sets visibility, and the Tab key
 * would then skip every link and field further down the page.
 */

/** Clears what a finished reveal leaves behind, so CSS hover effects keep working. */
export const CLEAR_REVEAL = 'transform,opacity'

/** Entrances start as soon as the element comes in at the bottom, so nothing is seen waiting. */
export const ENTER = 'top 96%'

/** The site's entrance: a short, small fade up. Always spread it: GSAP writes into the object it gets. */
export const FADE_UP = {
  y: 14,
  opacity: 0,
  duration: 0.45,
  ease: 'power3.out',
  clearProps: CLEAR_REVEAL,
} satisfies gsap.TweenVars

/** Slide gently in from the left. Always spread it. */
export const SLIDE_LEFT = {
  x: -24,
  opacity: 0,
  duration: 0.5,
  ease: 'power3.out',
  clearProps: CLEAR_REVEAL,
} satisfies gsap.TweenVars

/** Slide gently in from the right. Always spread it. */
export const SLIDE_RIGHT = {
  x: 24,
  opacity: 0,
  duration: 0.5,
  ease: 'power3.out',
  clearProps: CLEAR_REVEAL,
} satisfies gsap.TweenVars

/** Crisp pop-in scale reveal. Always spread it. */
export const POP_IN = {
  scale: 0.9,
  opacity: 0,
  duration: 0.42,
  ease: 'back.out(1.6)',
  clearProps: CLEAR_REVEAL,
} satisfies gsap.TweenVars

/** The words of each line, as the browser breaks them. */
function readLines(heading: Element) {
  const lines = new Map<number, string>()
  const range = document.createRange()
  const nodes = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT)
  while (nodes.nextNode()) {
    const node = nodes.currentNode as Text
    for (const { 0: word, index } of node.data.matchAll(/\S+/g)) {
      range.setStart(node, index)
      range.setEnd(node, index + 1)
      const top = Math.round(range.getBoundingClientRect().top)
      lines.set(top, (lines.get(top) ?? '') + word)
    }
  }
  return [...lines.values()].join('|')
}

/**
 * Heading lines slide up out of their masks. The lines are split at that moment and not
 * earlier: with the web font still loading they would break in other places.
 */
export function revealLines(heading: Element, trigger = heading) {
  gsap.set(heading, { opacity: 0 })
  ScrollTrigger.create({
    trigger,
    start: ENTER,
    once: true,
    onEnter: () => {
      requestAnimationFrame(() => {
        if (!heading.isConnected) return
        gsap.set(heading, { clearProps: 'opacity' })
        const before = readLines(heading)
        const split = SplitText.create(heading, { type: 'lines', mask: 'lines' })
        // Split lines can break at other words. The heading would then change when the entrance is over
        if (split.lines.map(line => (line.textContent ?? '').replace(/\s/g, '')).join('|') !== before) {
          split.revert()
          gsap.from(heading, { ...FADE_UP })
          return
        }
        gsap.from(split.lines, {
          yPercent: 105,
          duration: 0.45,
          stagger: 0.05,
          ease: 'power3.out',
          onComplete: () => split.revert(),
        })
      })
    },
  })
}

interface HeadingRevealOptions {
  trigger: Element
  kicker?: Target
  heading: Element
  /** Text and buttons that fade up with the heading. */
  then?: Target[]
}

/** The section intro: kicker fades up, heading lines slide up, the rest follows. Phones show text immediately. */
export function headingReveal({ trigger, kicker, heading, then = [] }: HeadingRevealOptions) {
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse), (max-width: 768px)').matches) return
  revealLines(heading, trigger)

  const timeline = gsap.timeline({ scrollTrigger: { trigger, start: ENTER, once: true } })
  if (kicker) timeline.from(kicker, { ...FADE_UP }, 0)
  then.forEach((target, i) => timeline.from(target, { ...FADE_UP }, Math.min((i + 1) * 0.05, 0.1)))
}

/** The same entrance for a SectionIntro, followed by the elements after it. */
export function introReveal(intro: Element, then: Target[] = []) {
  const heading = intro.querySelector('[data-motion="heading"]')!
  const others = Array.from(intro.querySelectorAll('[data-motion="reveal"]'))
  const kicker = others.filter(el => el.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING)
  const lead = others.filter(el => !kicker.includes(el))
  headingReveal({ trigger: intro, kicker: kicker.length ? kicker : undefined, heading, then: [...(lead.length ? [lead] : []), ...then] })
}

/** Runs an endless animation only while its trigger is on the screen. */
export function whileVisible(trigger: Element | null): ScrollTrigger.Vars {
  return { trigger, start: 'top bottom', end: 'bottom top', toggleActions: 'play pause resume pause' }
}

/** Endless gentle back-and-forth movement, while the trigger is on the screen. */
export function float(target: Target, trigger: Element, vars: gsap.TweenVars) {
  return gsap.to(target, {
    yoyo: true,
    repeat: -1,
    ease: 'sine.inOut',
    scrollTrigger: whileVisible(trigger),
    ...vars,
  })
}
