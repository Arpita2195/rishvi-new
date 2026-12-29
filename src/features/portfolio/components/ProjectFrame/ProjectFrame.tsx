import { cx } from '@/shared/lib/cx'
import type { Project } from '../../portfolio.types'
import styles from './ProjectFrame.module.css'

export type Device = 'desktop' | 'mobile'

const WIDTHS = { desktop: 1000, mobile: 480 }

interface ShotProps {
  project: Project
  device?: Device
  eager?: boolean
}

/** The screenshot of one website. */
export function Shot({ project: { slug, name, screens }, device = 'desktop', eager }: ShotProps) {
  if (!screens) return null
  return (
    <img
      className={styles.shot}
      src={`/portfolio/sites/${slug}-${device}.webp`}
      alt={`The home page of ${name} on a ${device === 'desktop' ? 'computer' : 'phone'}`}
      width={WIDTHS[device]}
      height={screens[device]}
      loading={eager ? 'eager' : 'lazy'}
    />
  )
}

/** A browser window. The class of the screen inside sets its shape. */
export function BrowserWindow({ name, className, children }: { name: string; className?: string; children: React.ReactNode }) {
  return (
    <span className={styles.window}>
      <span className={styles.bar} aria-hidden="true">
        <span className={styles.dots} />
        <span className={styles.address}>{name}</span>
      </span>
      <span className={cx(styles.screen, className)} data-motion="window">{children}</span>
    </span>
  )
}

/** A phone around its screen. */
export function Phone({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span className={cx(styles.phone, className)}>
      <span className={styles.screen}>{children}</span>
    </span>
  )
}

/** The one picture of a project without screenshots. */
export function Picture({ project: { slug, image } }: { project: Project }) {
  if (!image) return null
  return <img className={styles.app} src={`/portfolio/${slug}.webp`} alt={image.alt} width={1100} height={506} loading="lazy" />
}
