import { ChevronsRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { pageHref, type RoutePath } from '@/shared/config/routes'
import { site } from '@/shared/config/site'
import styles from './News.module.css'
import { NewsMotion } from './NewsMotion'

export interface NewsItem {
  title: string
  excerpt: string
  href: RoutePath
  /** The text on the thumbnail; its last line is bold. */
  bannerLines: string[]
  date?: string
}

interface NewsProps {
  intro: { kicker: string; heading: string; lead: string }
  items: readonly NewsItem[]
  /** The drawings on the thumbnails, in the order of the items. */
  art: readonly ReactNode[]
}

/** The latest articles, as cards. */
export function News({ intro, items, art }: NewsProps) {
  return (
    <NewsMotion className={styles.section} aria-labelledby="news-heading">
      <div className="wrap">
        <SectionIntro id="news-heading" {...intro} centered />

        <div className={styles.grid} data-motion="grid">
          {items.map(({ title, excerpt, href, bannerLines, date }, idx) => {
            return (
              <div className={styles.cardSlot} key={href}>
                <a className={styles.card} href={pageHref(href)}>
                  <div className={styles.thumb} aria-hidden="true">
                    <div className={styles.thumbBg} />
                    <div className={styles.thumbContent}>
                      <div className={styles.thumbLeft}>
                        <img src={site.logoWhite} alt="" width="281" height="93" className={styles.thumbLogo} loading="lazy" />
                        <div className={styles.thumbTitle}>
                          {bannerLines.map((line, i) => (
                            <span
                              key={i}
                              className={i === bannerLines.length - 1 ? styles.isBold : undefined}
                            >
                              {line}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className={styles.thumbArt} data-motion="art">
                        {art[idx]}
                      </div>
                    </div>
                  </div>

                  <div className={styles.body}>
                    <h3>{title}</h3>
                    <p>{excerpt}</p>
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
            )
          })}
        </div>
      </div>
    </NewsMotion>
  )
}
