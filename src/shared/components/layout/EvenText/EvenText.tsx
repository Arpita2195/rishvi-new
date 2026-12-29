'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/** The widest space between two words and the narrowest column of justified text, in font sizes. */
const WIDEST_SPACE = 0.62
/** The same for text that keeps its lines. */
const WIDEST_SPACE_KEPT = 0.85
const NARROWEST_COLUMN = 25
/** Changes nobody sees, of the spaces and the letters. Each one breaks the lines at other words. */
const FITS = [
  ['-0.02em', ''],
  ['-0.04em', ''],
  ['-0.06em', ''],
  ['0.02em', ''],
  ['0.04em', ''],
  ['', '-0.004em'],
  ['', '-0.008em'],
  ['', '0.004em'],
  ['', '0.008em'],
  ['-0.04em', '-0.006em'],
  ['-0.03em', '0.005em'],
  ['-0.06em', '-0.01em'],
]
/** So many paragraphs in one block look alike: all with two straight edges or none. */
const SMALL_BLOCK = 4

function fit(text: HTMLElement, [words, letters]: string[]) {
  text.style.wordSpacing = words
  text.style.letterSpacing = letters
}

/** The widest space between two words, in font sizes. */
function widestSpace(text: HTMLElement, size: number) {
  let widest = 0
  const range = document.createRange()
  const nodes = document.createTreeWalker(text, NodeFilter.SHOW_TEXT)
  while (nodes.nextNode()) {
    const node = nodes.currentNode as Text
    for (const { index } of node.data.matchAll(/\s/g)) {
      range.setStart(node, index)
      range.setEnd(node, index + 1)
      widest = Math.max(widest, range.getBoundingClientRect().width)
    }
  }
  return widest / size
}

/** Finds the line breaks with the most even spaces, at the same height. False when the words still stand too far apart. */
function makeEven(text: HTMLElement) {
  const size = parseFloat(getComputedStyle(text).fontSize)
  if (text.offsetWidth < NARROWEST_COLUMN * size) return false
  const height = text.offsetHeight
  const { top, bottom } = text.getBoundingClientRect()
  // Somebody may be reading it already, so its words stay where they are. Text with an entrance is not visible yet
  if (top < innerHeight && bottom > 0 && !text.closest('[data-motion]')) {
    return widestSpace(text, size) <= WIDEST_SPACE_KEPT
  }
  let best = ['', '']
  let widest = widestSpace(text, size)
  if (widest > 0.5) {
    for (const change of FITS) {
      fit(text, change)
      if (text.offsetHeight !== height) continue
      const space = widestSpace(text, size)
      if (space < widest) [best, widest] = [change, space]
    }
    fit(text, best)
  }
  return widest <= WIDEST_SPACE
}

/** Keeps the spaces in justified text even. Where that is not possible, the text gets a ragged edge. */
export function EvenText() {
  const path = usePathname()

  useEffect(() => {
    const check = (texts: HTMLElement[]) => {
      const visible = texts.filter(text => text.offsetWidth)
      visible.forEach(text => {
        text.removeAttribute('data-ragged')
        fit(text, ['', ''])
      })
      const ragged = new Set(visible.filter(text => getComputedStyle(text).textAlign === 'justify' && !makeEven(text)))
      for (const text of [...ragged]) {
        const block = visible.filter(other => other.parentElement === text.parentElement)
        if (block.length <= SMALL_BLOCK) block.forEach(other => ragged.add(other))
      }
      ragged.forEach(text => {
        fit(text, ['', ''])
        text.setAttribute('data-ragged', '')
      })
    }
    // Also runs when a closed answer opens
    const observer = new ResizeObserver(entries => check(entries.map(({ target }) => target as HTMLElement)))
    const texts = [...document.querySelectorAll<HTMLElement>('.prose p, p.prose, li.prose')]
    texts.forEach(text => observer.observe(text))
    document.fonts.ready.then(() => check(texts))
    return () => observer.disconnect()
  }, [path])

  return null
}
