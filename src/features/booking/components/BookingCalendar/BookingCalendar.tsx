'use client'

import { useState, useSyncExternalStore } from 'react'
import { Button } from '@/shared/components/ui/Button'
import { externalLinkProps } from '@/shared/lib/externalLink'
import { calendarText, calendarUrl } from '../../data'
import styles from './BookingCalendar.module.css'

const never = () => () => {}

/**
 * The calendar in the page. Microsoft only lets pages with https show it, so on http://localhost
 * a button opens it in a new tab instead.
 */
export function BookingCalendar() {
  const [loaded, setLoaded] = useState(false)
  // Unknown on the server and during the first render
  const secure = useSyncExternalStore(never, () => location.protocol === 'https:', () => null)

  if (secure === false)
    return (
      <div className={styles.outside}>
        <p>{calendarText.outside}</p>
        <Button href={calendarUrl} {...externalLinkProps(calendarUrl)}>
          {calendarText.button}
        </Button>
      </div>
    )

  return (
    <div className={styles.frame} aria-busy={!loaded}>
      {!loaded && (
        <div className={styles.waiting}>
          <span className={styles.days} aria-hidden="true">
            {Array.from({ length: 21 }, (_, i) => (
              <span key={i} />
            ))}
          </span>
          <p role="status">{calendarText.loading}</p>
        </div>
      )}
      {secure && (
        <iframe src={calendarUrl} title={calendarText.title} loading="lazy" onLoad={() => setLoaded(true)} data-loaded={loaded || undefined} />
      )}
      <noscript>
        <iframe src={calendarUrl} title={calendarText.title} data-loaded="" />
      </noscript>
    </div>
  )
}
