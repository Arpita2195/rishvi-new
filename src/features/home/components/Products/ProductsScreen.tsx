'use client'

import type { CSSProperties, ReactNode } from 'react'
import { cx } from '@/shared/lib/cx'
import { useTurns } from '../../useTurns'
import styles from './Products.module.css'

interface Props {
  items: { id: string; title: string; icon: ReactNode; photo: ReactNode; text: ReactNode }[]
}

/** Which way a folded part leans, so that its edges meet the edges of the parts beside it. */
const lean = (from: number) => (from === 0 ? 0 : (from % 2 === 0 ? -1 : 1) * Math.sign(from))

/** Opens one part at a time and goes on by itself on large screens, until a visitor chooses one. */
export function ProductsScreen({ items }: Props) {
  const { root, active, plays, next, choose } = useTurns(items.length)

  const open = (index: number, button: HTMLElement) => {
    choose(index)
    // On phones the parts above close, so the chosen one moves up: stay with it
    const part = button.closest('li')
    const list = part?.parentElement
    if (!part || !list || getComputedStyle(list).flexDirection !== 'column') return
    const top = list.getBoundingClientRect().top + index * parseFloat(getComputedStyle(list).getPropertyValue('--closed'))
    if (top < 90) window.scrollBy({ top: top - 90, behavior: 'smooth' })
  }

  return (
    <div ref={root} className={cx(styles.stage, plays && styles.plays)} data-motion="stage">
      <ul className={styles.screen} data-folds style={{ '--folded': items.length - 1 } as CSSProperties}>
        {items.map(({ id, title, icon, photo, text }, i) => (
          <li key={id} className={cx(styles.part, i === active && styles.open)} style={{ '--lean': lean(i - active) } as CSSProperties}>
            <div className={styles.leaf}>
              {photo}
              <button type="button" className={styles.label} aria-expanded={i === active} aria-controls={`product-${id}`} onClick={(event) => open(i, event.currentTarget)}>
                {icon}
                <span>{title}</span>
              </button>
              <div id={`product-${id}`} className={styles.text}>
                {text}
                {/* Its line fills while the product is shown; then the next one comes */}
                {i === active && <i className={styles.time} onAnimationEnd={next} aria-hidden="true" />}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
