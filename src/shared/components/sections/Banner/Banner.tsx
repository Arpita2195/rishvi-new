import { Fragment, type ReactNode } from 'react'
import { FlowLines } from '@/shared/components/ui/FlowLines'
import { Photo } from '@/shared/components/ui/Photo'
import { routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { breadcrumbList } from '@/shared/lib/jsonLd'
import { keepWhole } from '@/shared/lib/keepWhole'
import styles from './Banner.module.css'

interface BannerProps {
  /** The place in the breadcrumb and, without a heading of its own, the page title. */
  title: string
  /** For articles: the page of that place. The heading is then the last place for search engines. */
  titleHref?: string
  /** A longer page title. */
  heading?: string
  /** For articles: a small label above the title, a picture beside it and a line under it. */
  label?: string
  picture?: string
  children?: ReactNode
  /** A drawing beside the title, in place of a picture. */
  drawing?: ReactNode
  /** A drawing under the words that stands on the lower edge; the breadcrumb is above the words then. */
  foot?: ReactNode
  /** The places between Home and this page. */
  trail?: readonly { label: string; href?: string }[]
}

/** The coloured band with the page title at the top of every page except the homepage. */
export function Banner({ title, titleHref, heading, label, picture, children, drawing, foot, trail = [] }: BannerProps) {
  const places = [...trail, { label: title, href: titleHref }, ...(titleHref && heading ? [{ label: heading }] : [])]

  return (
    <section className={cx(styles.section, Boolean(foot) && styles.withFoot)} aria-labelledby="page-heading">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbList(places) }} />
      <FlowLines className={styles.waves} />
      <div className={cx('wrap', Boolean(picture || drawing) && styles.split)}>
        <div className={styles.copy}>
          {label && <span className={cx('pill', styles.label)}>{label}</span>}
          <h1 id="page-heading" className={cx(styles.heading, heading && styles.long)}>
            {heading ?? title}
          </h1>
          {children}
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <a href={routes.home}>Home</a> ||{' '}
            {trail.map(({ label, href }) => (
              <Fragment key={label}>
                {href ? <a href={href}>{label}</a> : label} ||{' '}
              </Fragment>
            ))}
            <span aria-current={picture ? undefined : 'page'}>{keepWhole(title)}</span>
          </nav>
        </div>
        {picture && (
          <Photo src={picture} alt="" width={1200} height={675} loading="eager" imgClassName={styles.picture} />
        )}
        {drawing}
        {foot}
      </div>
    </section>
  )
}
