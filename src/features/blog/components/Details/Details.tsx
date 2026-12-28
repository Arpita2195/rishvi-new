import { CalendarDays, Clock, PenLine } from 'lucide-react'
import { MetaLine } from '@/shared/components/ui/MetaLine'
import type { Post } from '@/shared/lib/content'

/** Who wrote the article, when, and how long it takes to read. */
export function Details({ post: { date, dateLabel, minutes } }: { post: Post }) {
  return (
    <MetaLine>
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
    </MetaLine>
  )
}
