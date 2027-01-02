'use client'

import { useEffect, useRef, useState } from 'react'
import { cx } from '@/shared/lib/cx'
import type { Heading } from '@/shared/lib/content'
import styles from './Contents.module.css'

/** A section counts as the current one once its heading is this far from the top of the window. */
const READING_LINE = 150

interface ContentsProps {
  headings: readonly Heading[]
  /** For very long texts: smaller headings show only in the part being read. */
  foldSubs?: boolean
}

/** Links to the headings of the text. The one being read is marked. */
export function Contents({ headings, foldSubs }: Readonly<ContentsProps>) {
  const list = useRef<HTMLOListElement>(null)
  const [current, setCurrent] = useState<string>()

  useEffect(() => {
    const targets = headings.map(({ id }) => document.getElementById(id)).filter(el => el !== null)
    if (!targets.length) return
    // Track which headings have crossed above READING_LINE without per-frame getBoundingClientRect() calls
    const passed = new Set<string>()
    const syncPassed = () => {
      passed.clear()
      for (const el of targets) {
        if (el.getBoundingClientRect().top <= READING_LINE) passed.add(el.id)
      }
      const last = targets.findLast(el => passed.has(el.id))?.id ?? ''
      setCurrent(last)
    }

    syncPassed()
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.boundingClientRect.top <= READING_LINE) passed.add(entry.target.id)
          else passed.delete(entry.target.id)
        }
        const last = targets.findLast(el => passed.has(el.id))?.id ?? ''
        setCurrent(last)
      },
      { rootMargin: `-${READING_LINE}px 0px 0px 0px`, threshold: 0 },
    )
    for (const el of targets) observer.observe(el)
    window.addEventListener('resize', syncPassed, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', syncPassed)
    }
  }, [headings])

  // In a low window the list scrolls by itself; keep the marked link in view without moving the page
  useEffect(() => {
    const link = list.current?.querySelector('[aria-current]')
    const box = list.current?.parentElement
    if (!link || !box) return
    const { top, bottom } = link.getBoundingClientRect()
    const frame = box.getBoundingClientRect()
    if (top < frame.top) box.scrollTop -= frame.top - top
    else if (bottom > frame.bottom) box.scrollTop += bottom - frame.bottom
  }, [current])

  // The big heading each link belongs to
  let part = ''
  const parts = headings.map(({ id, level }) => {
    if (level === 2) part = id
    return part
  })
  const openPart = parts[headings.findIndex(({ id }) => id === current)]

  return (
    <ol ref={list} className={styles.list}>
      {headings.map(({ id, text, level }, i) => (
        <li key={id} hidden={foldSubs && current !== undefined && level === 3 && parts[i] !== openPart}>
          <a
            href={`#${id}`}
            className={cx(styles.link, level === 3 && styles.sub)}
            aria-current={id === current ? 'location' : undefined}
          >
            {text}
          </a>
        </li>
      ))}
    </ol>
  )
}
