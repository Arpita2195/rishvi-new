'use client'

import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'
import { cx } from '@/shared/lib/cx'
import { keepWhole } from '@/shared/lib/keepWhole'
import styles from './Accordion.module.css'

export interface AccordionItem {
  /** Can start with a number, like "1. Consultation". */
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

/** Questions or steps, with exactly one open. Without JavaScript all of them are open. */
export function Accordion({ id, items, open, onOpen, className, contentClassName }: AccordionProps) {
  return (
    <div className={className}>
      {items.map(({ title, content }, i) => {
        const [, number, text] = /^(?:(\d+)\. )?(.*)$/.exec(title)!
        const panelId = `${id}-${i + 1}`
        const isOpen = i === open
        return (
          <div key={title} className={cx(styles.item, isOpen && styles.open)}>
            <h3 className={styles.heading}>
              <button
                type="button"
                className={styles.button}
                aria-expanded={isOpen}
                aria-controls={panelId}
                // One item is always open, so the open one cannot be closed
                aria-disabled={isOpen || undefined}
                onClick={() => onOpen(i)}
              >
                {number && (
                  <>
                    <span className={styles.number}>
                      {number}
                      <span className={styles.dot}>.</span>
                    </span>{' '}
                  </>
                )}
                <span>{keepWhole(text)}</span>
                <ChevronDown className={styles.arrow} size={20} strokeWidth={2} aria-hidden="true" />
              </button>
            </h3>
            <div id={panelId} className={cx(styles.panel, !number && styles.plain)}>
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
