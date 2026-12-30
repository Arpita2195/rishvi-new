'use client'

import { Children, type ReactNode } from 'react'
import { cx } from '@/shared/lib/cx'
import { useTurns } from '../../useTurns'
import styles from './Products.module.css'

interface Props {
  items: { id: string; title: string; tag: string }[]
  /** The products, in the order of the items. */
  children: ReactNode
}

/** Shows one product at a time and goes on by itself, until a visitor chooses one. */
export function ProductsStage({ items, children }: Props) {
  const { root, active, plays, next, onKeyDown, tab } = useTurns(items.length)

  return (
    <div ref={root} className={cx('wrap', styles.stage, plays && styles.plays)} data-motion="stage">
      <div className={styles.list} role="tablist" aria-label="Products" aria-orientation="vertical" onKeyDown={onKeyDown}>
        {items.map(({ id, title, tag }, i) => (
          <button key={id} {...tab(i)} id={`product-tab-${id}`} aria-controls={`product-${id}`} className={styles.tab}>
            <strong>{title}</strong>
            <span>{tag}</span>
            {/* Its line fills while the product is shown; then the next one comes */}
            {i === active && <i className={styles.time} onAnimationEnd={next} aria-hidden="true" />}
          </button>
        ))}
      </div>
      <div className={styles.panels}>
        {Children.map(children, (child, i) => {
          const id = items[i]?.id
          return (
            <div id={`product-${id}`} className={cx(styles.panel, i === active && styles.shown)} role="tabpanel" aria-labelledby={`product-tab-${id}`}>
              {child}
            </div>
          )
        })}
      </div>
    </div>
  )
}
