'use client'

import { Children, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { useReducedMotion } from '@/shared/animation/useReducedMotion'
import { cx } from '@/shared/lib/cx'
import styles from './Products.module.css'

interface Props {
  items: { id: string; title: string; tag: string }[]
  /** The products, in the order of the items. */
  children: ReactNode
}

/** Shows one product at a time and goes on by itself, until a visitor chooses one. */
export function ProductsStage({ items, children }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const [active, setActive] = useState(0)
  const [chosen, setChosen] = useState(false)
  const [seen, setSeen] = useState(false)
  const still = useReducedMotion()
  const plays = seen && !chosen && !still

  useEffect(() => {
    if (!root.current) return
    const observer = new IntersectionObserver(([entry]) => setSeen(Boolean(entry?.isIntersecting)), { threshold: 0.35 })
    observer.observe(root.current)
    return () => observer.disconnect()
  }, [])

  const choose = (index: number) => {
    setChosen(true)
    setActive(index)
  }

  const onKeyDown = (event: KeyboardEvent) => {
    const last = items.length - 1
    const next = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    choose(next)
    tabs.current[next]?.focus()
  }

  return (
    <div ref={root} className={cx('wrap', styles.stage, plays && styles.plays)} data-motion="stage">
      <div className={styles.list} role="tablist" aria-label="Products" aria-orientation="vertical" onKeyDown={onKeyDown}>
        {items.map(({ id, title, tag }, i) => (
          <button
            key={id}
            ref={el => {
              tabs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`product-tab-${id}`}
            aria-controls={`product-${id}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            className={styles.tab}
            onClick={() => choose(i)}
          >
            <strong>{title}</strong>
            <span>{tag}</span>
            {/* Its line fills while the product is shown; then the next one comes */}
            {i === active && <i className={styles.time} onAnimationEnd={() => setActive((i + 1) % items.length)} aria-hidden="true" />}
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
