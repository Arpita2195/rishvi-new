'use client'

import { useEffect, useRef, useState } from 'react'
import { cx } from '@/shared/lib/cx'
import type { Heading } from '@/shared/lib/content'
import styles from './Contents.module.css'

/** A section counts as the current one once its heading is this far from the top of the window. */
const READING_LINE = 150

/** Links to the headings of the article. The one being read is marked. */
export function Contents({ headings }: { headings: readonly Heading[] }) {
  const list = useRef<HTMLOListElement>(null)
  const [current, setCurrent] = useState<string>()

  useEffect(() => {
    const targets = headings.map(({ id }) => document.getElementById(id)).filter(el => el !== null)
    const mark = () => setCurrent(targets.findLast(el => el.getBoundingClientRect().top <= READING_LINE)?.id)
    mark()
    window.addEventListener('scroll', mark, { passive: true })
    window.addEventListener('resize', mark)
    return () => {
      window.removeEventListener('scroll', mark)
      window.removeEventListener('resize', mark)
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

  return (
    <ol ref={list} className={styles.list}>
      {headings.map(({ id, text, level }) => (
        <li key={id}>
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
