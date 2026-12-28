import { CalendarDays, Clock, PenLine } from 'lucide-react'
import type { Post } from '@/shared/lib/content'
import styles from './Details.module.css'

/** Who wrote the article, when, and how long it takes to read. */
export function Details({ post: { date, dateLabel, minutes } }: { post: Post }) {
  return (
    <p className={styles.details}>
      <span>
        <PenLine size={16} aria-hidden="true" />
        Rishvi
      </span>
      <span>
        <CalendarDays size={16} aria-hidden="true" />
        <time dateTime={date}>{dateLabel}</time>
      </span>
      <span>
        <Clock size={16} aria-hidden="true" />
        {minutes} {minutes === 1 ? 'minute' : 'minutes'} to read
      </span>
    </p>
  )
}
