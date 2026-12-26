import { ChevronsRight } from 'lucide-react'
import { pageHref } from '@/shared/config/routes'
import { site } from '@/shared/config/site'
import { cx } from '@/shared/lib/cx'
import { news } from '../../data/news'
import styles from './News.module.css'
import { NewsMotion } from './NewsMotion'
import { ThumbIllustration } from './ThumbIllustration'

export function News() {
  return (
    <NewsMotion className={styles.section} aria-labelledby="news-heading">
      <div className="wrap">
        <div className={styles.header} data-motion="header">
          <p className={cx('pill', styles.kicker)} data-motion="kicker">
            Our Latest Update
          </p>
          <h2 id="news-heading" className={styles.heading} data-motion="heading">
            Read Our Latest News
          </h2>
          <p className={styles.sub} data-motion="sub">
            Stay updated with the latest news and insights from our industry and beyond.
          </p>
        </div>

        <div className={styles.grid} data-motion="grid">
          {news.map(({ title, excerpt, href, bannerLines }, idx) => {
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
                        <ThumbIllustration index={idx} />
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
