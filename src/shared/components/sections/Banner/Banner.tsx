import type { ReactNode } from 'react'
import { FlowLines } from '@/shared/components/ui/FlowLines'
import { Photo } from '@/shared/components/ui/Photo'
import { routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import styles from './Banner.module.css'

interface BannerProps {
  /** The place in the breadcrumb and, without a heading of its own, the page title. */
  title: string
  /** A longer page title. */
  heading?: string
  /** For articles: a small label above the title, a picture beside it and a line under it. */
  label?: string
  picture?: string
  children?: ReactNode
}

/** The coloured band with the page title at the top of every page except the homepage. */
export function Banner({ title, heading, label, picture, children }: BannerProps) {
  return (
    <section className={styles.section} aria-labelledby="page-heading">
      <FlowLines className={styles.waves} />
      <div className={cx('wrap', picture && styles.split)}>
        <div className={styles.copy}>
          {label && <span className={cx('pill', styles.label)}>{label}</span>}
          <h1 id="page-heading" className={cx(styles.heading, heading && styles.long)}>
            {heading ?? title}
          </h1>
          {children}
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <a href={routes.home}>Home</a> || <span aria-current={picture ? undefined : 'page'}>{title}</span>
          </nav>
        </div>
        {picture && (
          <Photo src={picture} alt="" width={1200} height={675} loading="eager" imgClassName={styles.picture} />
        )}
      </div>
    </section>
  )
}
