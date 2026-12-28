import { ChevronsRight } from 'lucide-react'
import { Photo } from '@/shared/components/ui/Photo'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { externalLinkProps } from '@/shared/lib/externalLink'
import { keepWhole } from '@/shared/lib/keepWhole'
import styles from './News.module.css'
import { NewsMotion } from './NewsMotion'

export interface NewsItem {
  title: string
  excerpt: string
  href: string
  /** The picture of the article; `src` as in Photo. */
  picture: { src: string; alt: string }
  /** Like "January 27, 2026". */
  date?: string
}

interface NewsProps {
  intro: { kicker?: string; heading: string; lead: string }
  items: readonly NewsItem[]
}

/** The latest articles, as cards. */
export function News({ intro, items }: NewsProps) {
  return (
    <NewsMotion className={styles.section} aria-labelledby="news-heading">
      <div className="wrap">
        <SectionIntro id="news-heading" {...intro} centered />

        <div className={cx(styles.grid, items.length === 2 && styles.pair)} data-motion="grid">
          {items.map(({ title, excerpt, href, picture, date }) => (
            <div className={styles.cardSlot} key={href}>
              <a className={styles.card} href={href} {...externalLinkProps(href)}>
                <Photo {...picture} width={1200} height={675} imgClassName={styles.picture} />
                <div className={styles.body}>
                  <h3>{keepWhole(title)}</h3>
                  <p>{keepWhole(excerpt)}</p>
                  <span className={styles.readmore}>
                    READ MORE
                    <ChevronsRight
                      className={styles.arrow}
                      size={15}
                      strokeWidth={2.4}
                      aria-hidden="true"
                    />
                  </span>
                  {date && <span className={styles.date}>{date}</span>}
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </NewsMotion>
  )
}
