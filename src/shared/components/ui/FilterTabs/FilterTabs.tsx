'use client'

import { useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { cx } from '@/shared/lib/cx'
import { keepWhole } from '@/shared/lib/keepWhole'
import styles from './FilterTabs.module.css'

interface FilterTabsProps {
  label: string
  /** The tabs open the panel with the id `${idBase}-panel`. */
  idBase: string
  tabs: readonly { id: string; label: string; count: number }[]
  active: string
  onChange: (id: string) => void
  /** On narrow screens the row scrolls sideways instead of wrapping. */
  scroll?: boolean
}

/** A row of tabs with a highlight that slides to the chosen one. */
export function FilterTabs({ label, idBase, tabs, active, onChange, scroll }: FilterTabsProps) {
  const list = useRef<HTMLDivElement>(null)
  const [highlight, setHighlight] = useState<CSSProperties>()

  useLayoutEffect(() => {
    const row = list.current
    if (!row) return
    const place = () => {
      const tab = row.querySelector<HTMLElement>('[aria-selected="true"]')
      if (!tab) return
      const { offsetLeft: left, offsetTop: top, offsetWidth: width, offsetHeight: height } = tab
      setHighlight({ left, top, width, height })
    }
    place()
    // Tabs move when the row wraps or the web font arrives
    const observer = new ResizeObserver(place)
    observer.observe(row)
    return () => observer.disconnect()
  }, [active])

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = (tabs.findIndex(tab => tab.id === active) + step + tabs.length) % tabs.length
    onChange(tabs[next].id)
    list.current?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus()
  }

  return (
    <div ref={list} className={cx(styles.list, scroll && styles.scroll, highlight && styles.ready)} role="tablist" aria-label={label} onKeyDown={onKeyDown}>
      {highlight && <span className={styles.highlight} style={highlight} aria-hidden="true" />}
      {tabs.map(tab => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          id={`${idBase}-tab-${tab.id}`}
          className={styles.tab}
          aria-selected={tab.id === active}
          aria-controls={`${idBase}-panel`}
          tabIndex={tab.id === active ? 0 : -1}
          onClick={() => onChange(tab.id)}
        >
          <span>{keepWhole(tab.label)}</span>
          <span className={styles.count}>{tab.count}</span>
        </button>
      ))}
    </div>
  )
}
