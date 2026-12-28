import { FlowLines } from '@/shared/components/ui/FlowLines'
import { routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import styles from './Banner.module.css'

interface BannerProps {
  /** The name of the page, in the breadcrumb and, without a heading of its own, as the page title. */
  title: string
  /** A longer page title. */
  heading?: string
}

/** The coloured band with the page title at the top of every page except the homepage. */
export function Banner({ title, heading }: BannerProps) {
  return (
    <section className={styles.section} aria-labelledby="page-heading">
      <FlowLines className={styles.waves} />
      <div className={cx('wrap', styles.copy)}>
        <h1 id="page-heading" className={cx(styles.heading, heading && styles.long)}>
          {heading ?? title}
        </h1>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <a href={routes.home}>Home</a> || <span aria-current="page">{title}</span>
        </nav>
      </div>
    </section>
  )
}
