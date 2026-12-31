'use client'

import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { ScrollTrigger } from '@/shared/animation/gsap'
import { keepWhole } from '@/shared/lib/keepWhole'
import styles from './Stepper.module.css'

export interface StepperItem {
  title: string
  content: ReactNode
}

interface Props {
  items: StepperItem[]
  /** What one item is called, like "Step". Left out, the items are only numbered. */
  unit?: string
  /** Shown under the list. */
  action?: ReactNode
}

const two = (n: number) => String(n).padStart(2, '0')

/** A list to choose from, with one item at a time beside it. Without JavaScript all of them are shown. */
export function Stepper({ items, unit, action }: Props) {
  const id = useId()
  const [active, setActive] = useState(0)
  const list = useRef<HTMLOListElement>(null)
  const total = items.length
  const next = unit ? `Next ${unit.toLowerCase()}` : 'Next'

  // A long list scrolls by itself, so it follows the chosen item without moving the page
  useEffect(() => {
    const box = list.current
    const item = box?.children[active]
    if (!box || !(item instanceof HTMLElement)) return
    box.scrollTo({
      top: item.offsetTop - (box.clientHeight - item.offsetHeight) / 2,
      left: item.offsetLeft - (box.clientWidth - item.offsetWidth) / 2,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }, [active])

  // The card changes height, which moves where the sections below start their animations
  useEffect(() => {
    ScrollTrigger.refresh()
  }, [active])

  const go = (to: number) => setActive(Math.min(Math.max(to, 0), total - 1))

  return (
    <div className={styles.stepper} data-motion="reveal">
      <ol ref={list} className={styles.tabs} data-lenis-prevent>
        {items.map(({ title }, i) => (
          <li key={`${i}-${title}`}>
            <button
              type="button"
              className={styles.tab}
              aria-current={i === active ? 'step' : undefined}
              aria-controls={`${id}-${i}`}
              onClick={() => go(i)}
            >
              <span className={styles.number} aria-hidden="true">
                {two(i + 1)}
              </span>
              <span className={styles.name}>
                {unit && (
                  <span className={styles.unit}>
                    {unit} {i + 1}
                  </span>
                )}
                <span className={styles.title}>{keepWhole(title)}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>

      <div className={styles.card}>
        <span className={styles.progress} aria-hidden="true">
          <span style={{ transform: `scaleX(${(active + 1) / total})` }} />
        </span>
        {/* Above the item, so the buttons stay put while the card changes height */}
        <div className={styles.controls}>
          <button type="button" className={styles.previous} aria-disabled={active === 0} onClick={() => go(active - 1)}>
            <ArrowLeft size={16} strokeWidth={2.2} aria-hidden="true" /> Previous
          </button>
          <span className={styles.position} aria-live="polite">
            {active + 1} / {total}
          </span>
          <button type="button" className={styles.next} aria-disabled={active === total - 1} onClick={() => go(active + 1)}>
            {next} <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>
        <div>
          {items.map(({ title, content }, i) => (
            <div key={`${i}-${title}`} id={`${id}-${i}`} className={styles.panel} data-active={i === active || undefined}>
              <span className={styles.watermark} aria-hidden="true">
                {two(i + 1)}
              </span>
              <p className={styles.count}>{unit ? `${unit} ${i + 1} of ${total}` : `${i + 1} of ${total}`}</p>
              <h3>{keepWhole(title)}</h3>
              {content}
            </div>
          ))}
        </div>
      </div>

      {action && <div className={styles.action}>{action}</div>}
    </div>
  )
}
