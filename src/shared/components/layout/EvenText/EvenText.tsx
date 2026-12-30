'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

const TEXTS = ':is(main, footer) :is(p, li, dd, blockquote)'
/** Spaces between two words, in font sizes: so wide is fine, and wider than this is a visible gap. */
const GOOD_SPACE = 0.5
const WIDEST_SPACE = 1
const WHOLE_WORDS = 0.65
/** Changes nobody sees, of the spaces and the letters, smallest first. Each one breaks the lines at other words. */
const FITS = [0, -0.004, 0.004, -0.008, 0.008, -0.012, 0.012, 0.016, -0.016, 0.02, -0.02, 0.026].flatMap(letters =>
  [0, -0.02, 0.02, -0.04, 0.04].map(words => [`${words}em`, `${letters}em`]),
)
/** A text that has to have straight edges can also be a few pixels narrower than its card. */
const NARROWER = [2, 4, 6, 8].flatMap(sides =>
  [0, -0.008, 0.008, -0.016, 0.016, -0.024, 0.024].map(letters => ['0em', `${letters}em`, `0 ${sides}px`]),
)
/** Text is prepared this far before it comes on the screen, so a long page does not do it all at once. */
const AHEAD = '1500px 0px'
/** Milliseconds of work in one frame, so scrolling stays smooth. */
const TIME = 6

function fit(text: HTMLElement, [words, letters, sides = '']: string[]) {
  text.style.wordSpacing = words
  text.style.letterSpacing = letters
  text.style.padding = sides
}

/** The widest space between two words, in font sizes. */
function widestSpace(text: HTMLElement, size: number) {
  // In a card that is shown larger or smaller
  const scale = text.getBoundingClientRect().width / text.offsetWidth
  let widest = 0
  const range = document.createRange()
  const nodes = document.createTreeWalker(text, NodeFilter.SHOW_TEXT)
  while (nodes.nextNode()) {
    const node = nodes.currentNode as Text
    for (const { index } of node.data.matchAll(/\s/g)) {
      range.setStart(node, index)
      range.setEnd(node, index + 1)
      // At the end of a line there can be a second, empty rectangle on the next line
      for (const { width } of range.getClientRects()) widest = Math.max(widest, width)
    }
  }
  return widest / size / scale
}

/**
 * Finds the line breaks with the most even spaces. False when the words still stand too far apart.
 * Text on the screen keeps its height; below it, a line more or less moves nothing that a visitor sees.
 * Words that somebody may be reading already stay where they are.
 */
function makeEven(text: HTMLElement, reading: boolean, always: boolean) {
  const size = parseFloat(getComputedStyle(text).fontSize)
  if (reading) return widestSpace(text, size) <= WIDEST_SPACE

  const height = text.offsetHeight
  const line = text.getBoundingClientRect().top > innerHeight * 1.5 ? parseFloat(getComputedStyle(text).lineHeight) * 1.2 : 0

  // Better without split words, when the spaces allow it
  text.style.hyphens = 'manual'
  if (Math.abs(text.offsetHeight - height) <= line && widestSpace(text, size) <= WHOLE_WORDS) return true
  text.style.hyphens = ''

  let widest = widestSpace(text, size)
  if (widest <= GOOD_SPACE) return true
  let best = ['', '']
  for (const change of always ? [...FITS, ...NARROWER] : FITS) {
    fit(text, change)
    if (!always && Math.abs(text.offsetHeight - height) > line) continue
    const space = widestSpace(text, size)
    if (space < widest) [best, widest] = [change, space]
    if (widest <= GOOD_SPACE) break
  }
  fit(text, best)
  return widest <= WIDEST_SPACE
}

/** Texts in cards beside each other look alike: all with two straight edges or none. */
function row(text: HTMLElement, texts: HTMLElement[]) {
  const top = text.getBoundingClientRect().top
  return texts.filter(other => other.className === text.className && Math.abs(other.getBoundingClientRect().top - top) < 4)
}

/** Keeps the spaces in justified text even. Where that is not possible, the text gets a ragged edge. */
export function EvenText() {
  const path = usePathname()

  useEffect(() => {
    const near = new Set<HTMLElement>()
    // On the screen from the start. Text with an entrance is not visible yet
    const atStart = new Set<HTMLElement>()
    const failed = new Set<HTMLElement>()
    const waiting = new Set<HTMLElement>()
    /** The width and font that a text was prepared for, so it is not done again when only its height changes. */
    const done = new WeakMap<HTMLElement, string>()
    let started = false
    let next = 0

    const check = (text: HTMLElement) => {
      if (!text.offsetWidth) return
      const state = `${text.offsetWidth} ${document.fonts.status}`
      const before = done.get(text)
      if (before === state) return
      done.set(text, state)
      const { top, bottom } = text.getBoundingClientRect()
      const onScreen = top < innerHeight && bottom > 0
      // Only the font came in: words on the screen stay on their lines
      const reading = atStart.has(text) || (onScreen && before?.split(' ')[0] === `${text.offsetWidth}`)
      if (!reading) {
        fit(text, ['', ''])
        text.style.hyphens = ''
      }
      text.removeAttribute('data-ragged')
      failed.delete(text)
      if (getComputedStyle(text).textAlign !== 'justify') return
      // A text in a card can ask for straight edges in any case, with the best spaces there are
      const always = Boolean(getComputedStyle(text).getPropertyValue('--straight'))
      const even = makeEven(text, reading, always)
      if (always) return
      if (!even) failed.add(text)
      const texts = row(text, [...near])
      if (!texts.some(other => failed.has(other))) return
      for (const other of texts) {
        fit(other, ['', ''])
        other.setAttribute('data-ragged', '')
      }
    }
    const work = () => {
      next = 0
      const end = performance.now() + TIME
      for (const text of waiting) {
        waiting.delete(text)
        check(text)
        if (performance.now() > end) break
      }
      if (waiting.size) next = requestAnimationFrame(work)
    }
    const plan = (texts: Iterable<HTMLElement>) => {
      for (const text of texts) waiting.add(text)
      next ||= requestAnimationFrame(work)
    }

    // Also runs when a closed answer opens
    const size = new ResizeObserver(entries => plan(entries.map(({ target }) => target as HTMLElement)))
    const screen = new IntersectionObserver(
      entries => {
        for (const { isIntersecting, target, boundingClientRect } of entries) {
          if (!isIntersecting) continue
          const text = target as HTMLElement
          screen.unobserve(text)
          if (!started && boundingClientRect.top < innerHeight && !text.closest('[data-motion]')) atStart.add(text)
          // The closed parts of a list are cut off, so they never come near: they are prepared with the open one
          const parts = text.closest('[data-folds]')?.querySelectorAll<HTMLElement>(TEXTS) ?? [text]
          for (const part of parts) {
            near.add(part)
            size.observe(part)
          }
        }
        started = true
      },
      { rootMargin: AHEAD },
    )
    document.querySelectorAll<HTMLElement>(TEXTS).forEach(text => screen.observe(text))
    let left = false
    document.fonts.ready.then(() => !left && plan(near))
    return () => {
      left = true
      cancelAnimationFrame(next)
      size.disconnect()
      screen.disconnect()
    }
  }, [path])

  return null
}
