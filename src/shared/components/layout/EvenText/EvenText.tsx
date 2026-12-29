'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/** The widest space between two words and the narrowest column of justified text, in font sizes. */
const WIDEST_SPACE = 0.85
const NARROWEST_COLUMN = 25

function hasGaps(text: HTMLElement) {
  const size = parseFloat(getComputedStyle(text).fontSize)
  if (text.offsetWidth < NARROWEST_COLUMN * size) return true

  const range = document.createRange()
  const nodes = document.createTreeWalker(text, NodeFilter.SHOW_TEXT)
  while (nodes.nextNode()) {
    const node = nodes.currentNode as Text
    for (const { index } of node.data.matchAll(/\s/g)) {
      range.setStart(node, index)
      range.setEnd(node, index + 1)
      if (range.getBoundingClientRect().width > WIDEST_SPACE * size) return true
    }
  }
  return false
}

/** Justified texts whose words would stand too far apart get a ragged edge instead. The lines stay the same. */
export function EvenText() {
  const path = usePathname()

  useEffect(() => {
    const check = (texts: HTMLElement[]) => {
      const visible = texts.filter(text => text.offsetWidth)
      visible.forEach(text => text.removeAttribute('data-ragged'))
      const ragged = visible.filter(text => getComputedStyle(text).textAlign === 'justify' && hasGaps(text))
      ragged.forEach(text => text.setAttribute('data-ragged', ''))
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
