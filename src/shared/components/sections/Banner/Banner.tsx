import { Fragment } from 'react'
import { FlowLines } from '@/shared/components/ui/FlowLines'
import { linkHref, routes, type RoutePath } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import styles from './Banner.module.css'

/** The coloured band with the page title at the top of every page except the homepage. */
interface BannerProps {
  title: string
  /** The pages between Home and this one, for the breadcrumb. */
  parents?: readonly { label: string; href: RoutePath }[]
}

export function Banner({ title, parents = [] }: BannerProps) {
  return (
    <section className={styles.section} aria-labelledby="page-heading">
      <FlowLines className={styles.waves} />
      <div className={cx('wrap', styles.copy)}>
        <h1 id="page-heading" className={styles.heading}>
          {title}
        </h1>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <a href={routes.home}>Home</a> ||{' '}
          {parents.map(parent => (
            <Fragment key={parent.href}>
              <a href={linkHref(parent.href)}>{parent.label}</a> ||{' '}
            </Fragment>
          ))}
          <span aria-current="page">{title}</span>
        </nav>
      </div>
    </section>
  )
}
