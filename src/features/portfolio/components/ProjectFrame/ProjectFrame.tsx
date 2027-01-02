import type { CSSProperties } from 'react'
import { cx } from '@/shared/lib/cx'
import type { Project } from '../../portfolio.types'
import styles from './ProjectFrame.module.css'

export type Device = 'desktop' | 'mobile'

const WIDTHS = { desktop: 1000, mobile: 360 }

interface ShotProps {
  project: Project
  device?: Device
  eager?: boolean
  /** The small picture of the top of the page, for a card. */
  top?: boolean
  onLoad?: () => void
}

/** The screenshot of one website. */
export function Shot({ project: { slug, name, screens }, device = 'desktop', eager, top, onLoad }: ShotProps) {
  if (!screens) return null
  const src = `/portfolio/sites/${slug}-${top ? 'card' : device}.webp`
  const responsive = !top && device === 'desktop'
  return (
    <img
      className={styles.shot}
      src={src}
      srcSet={responsive ? `/portfolio/sites/${slug}-desktop-640.webp 640w, ${src} 1000w` : undefined}
      sizes={responsive ? '(max-width: 768px) 320px, 640px' : undefined}
      alt={`The home page of ${name} on a ${device === 'desktop' ? 'computer' : 'phone'}`}
      width={WIDTHS[device]}
      height={top ? 750 : screens[device]}
      // A longer page glides for longer, so it never rushes past
      style={{ '--glide': `${Math.min(24, Math.max(7, screens[device] / 350)).toFixed(1)}s` } as CSSProperties}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onLoad={onLoad}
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
      <span className={cx(styles.screen, className)}>{children}</span>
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
  return <img className={styles.app} src={`/portfolio/${slug}.webp`} alt={image.alt} width={1100} height={506} loading="lazy" decoding="async" />
}
