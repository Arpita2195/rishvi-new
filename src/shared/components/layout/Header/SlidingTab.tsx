'use client'

import { useLayoutEffect, useRef } from 'react'
import styles from './Header.module.css'

/**
 * What moves with the picked entry of the mega menu: the white tab behind it, and a parcel that
 * travels the route drawn through the icons of the entries.
 */
export function SlidingTab({ picked, open }: { picked: string; open: boolean }) {
  const tabRef = useRef<HTMLSpanElement>(null)
  const routeRef = useRef<HTMLSpanElement>(null)
  const parcelRef = useRef<SVGSVGElement>(null)

  useLayoutEffect(() => {
    const tab = tabRef.current
    const route = routeRef.current
    const parcel = parcelRef.current
    const rows = Array.from(tab?.parentElement?.querySelectorAll<HTMLElement>('[data-row]') ?? [])
    const row = rows.find(entry => entry.hasAttribute('data-picked'))
    if (!open || !tab || !route || !parcel || !row) return

    const middle = (entry: HTMLElement) => entry.offsetTop + entry.offsetHeight / 2
    const place = () => {
      tab.style.height = `${row.offsetHeight}px`
      tab.style.translate = `0 ${row.offsetTop}px`
      // It waits on the route just above the icon
      parcel.style.translate = `0 ${middle(row) - 22}px`
      route.style.top = `${middle(rows[0]!)}px`
      route.style.height = `${middle(rows[rows.length - 1]!) - middle(rows[0]!)}px`
    }
    // The first time there is nowhere to come from
    if (!tab.offsetHeight) {
      tab.style.transition = parcel.style.transition = 'none'
      place()
      void tab.offsetHeight
      tab.style.transition = parcel.style.transition = ''
    } else place()
  }, [picked, open])

  return (
    <>
      <span ref={tabRef} className={styles.tab} aria-hidden="true" />
      <span ref={routeRef} className={styles.route} aria-hidden="true" />
      <svg ref={parcelRef} className={styles.parcel} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <path d="M8 1 15 4.5 8 8 1 4.5Z" fill="var(--violet-mid)" />
        <path d="M1 4.5 8 8V15L1 11.500Z" fill="var(--violet)" />
        <path d="M15 4.5 8 8V15L15 11.500Z" fill="var(--violet-dark)" />
        <path d="M4.5 2.750 11.500 6.250" stroke="#fff" strokeWidth="1.500" />
      </svg>
    </>
  )
}
