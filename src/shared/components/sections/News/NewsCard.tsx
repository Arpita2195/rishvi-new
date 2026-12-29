import { ChevronsRight } from 'lucide-react'
import { Photo } from '@/shared/components/ui/Photo'
import { externalLinkProps } from '@/shared/lib/externalLink'
import { keepWhole } from '@/shared/lib/keepWhole'
import styles from './News.module.css'

export interface NewsItem {
  title: string
  excerpt: string
  href: string
  /** The picture of the article; `src` as in Photo. A few old articles have none. */
  picture?: { src: string; alt: string }
  /** Like "January 27, 2026". */
  date?: string
}

/** One article as a card. */
export function NewsCard({ title, excerpt, href, picture, date }: NewsItem) {
  return (
    <a className={styles.card} href={href} {...externalLinkProps(href)}>
      {!picture ? (
        <span className={styles.noPicture} aria-hidden="true" />
      ) : (
        <Photo {...picture} width={1200} height={675} imgClassName={styles.picture} />
      )}
      <div className={styles.body}>
        <h3>{keepWhole(title)}</h3>
        <p>{keepWhole(excerpt)}</p>
        <span className={styles.readmore}>
          READ MORE
          <ChevronsRight className={styles.arrow} size={15} strokeWidth={2.4} aria-hidden="true" />
        </span>
        {date && <span className={styles.date}>{date}</span>}
      </div>
    </a>
  )
}
