'use client'

import { useEffect, useRef } from 'react'
import { cx } from '@/shared/lib/cx'
import { keepWhole } from '@/shared/lib/keepWhole'
import styles from './FilterTabs.module.css'

interface LinkTabsProps {
  label: string
  tabs: readonly { href: string; label: string; count: number; current: boolean }[]
}

/** The look of FilterTabs for lists that have a page each. On narrow screens the row scrolls sideways. */
export function LinkTabs({ label, tabs }: LinkTabsProps) {
  const row = useRef<HTMLElement>(null)

  // The chosen tab may be outside a row that scrolls
  useEffect(() => {
    const list = row.current
    const tab = list?.querySelector<HTMLElement>('[aria-current]')
    if (list && tab) list.scrollLeft = tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2
  }, [])

  return (
    <nav ref={row} className={cx(styles.list, styles.scroll)} aria-label={label}>
      {tabs.map(tab => (
        <a key={tab.href} href={tab.href} className={styles.tab} aria-current={tab.current ? 'page' : undefined}>
          <span>{keepWhole(tab.label)}</span>
          <span className={styles.count}>{tab.count}</span>
        </a>
      ))}
    </nav>
  )
}
