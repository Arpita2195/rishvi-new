'use client'

import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'
import { cx } from '@/shared/lib/cx'
import styles from './Accordion.module.css'

export interface AccordionItem {
  /** May start with its number, like "1. Consultation"; without one its place in the list is used. */
  title: string
  content: ReactNode
}

interface AccordionProps {
  /** Start of the element ids; must be unique on the page. */
  id: string
  items: readonly AccordionItem[]
  open: number
  onOpen: (item: number) => void
  className?: string
  contentClassName?: string
}

/** Numbered questions or steps, with exactly one open. Without JavaScript all of them are open. */
export function Accordion({ id, items, open, onOpen, className, contentClassName }: AccordionProps) {
  return (
    <div className={className}>
      {items.map(({ title, content }, i) => {
        const [, number = String(i + 1), text = title] = /^(\d+)\. (.*)$/.exec(title) ?? []
        const isOpen = i === open
        return (
          <div key={title} className={cx(styles.item, isOpen && styles.open)}>
            <h3>
              <button
                type="button"
                className={styles.button}
                aria-expanded={isOpen}
                aria-controls={`${id}-${number}`}
                // One item is always open, so the open one cannot be closed
                aria-disabled={isOpen || undefined}
                onClick={() => onOpen(i)}
              >
                <span className={styles.number}>
                  {number}
                  <span className={styles.dot}>.</span>
                </span>{' '}
                {text}
                <ChevronDown className={styles.arrow} size={20} strokeWidth={2} aria-hidden="true" />
              </button>
            </h3>
            <div id={`${id}-${number}`} className={styles.panel}>
              <div className={styles.clip}>
                <div className={cx(styles.content, contentClassName)}>{content}</div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
