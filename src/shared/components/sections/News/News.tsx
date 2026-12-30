import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import styles from './News.module.css'
import { NewsCard, type NewsItem } from './NewsCard'
import { NewsMotion } from './NewsMotion'

interface NewsProps {
  intro: { kicker?: string; heading: string; lead?: string }
  items: readonly NewsItem[]
}

/** The latest articles, as cards. */
export function News({ intro, items }: NewsProps) {
  return (
    <NewsMotion className={styles.section} aria-labelledby="news-heading">
      <div className="wrap">
        <SectionIntro id="news-heading" {...intro} centered />

        <div className={cx(styles.grid, items.length === 2 && styles.pair, items.length > 6 && items.length % 4 === 0 && styles.four)} data-motion="grid">
          {items.map(item => (
            <div className={styles.cardSlot} key={item.href}>
              <NewsCard {...item} />
            </div>
          ))}
        </div>
      </div>
    </NewsMotion>
  )
}
