import { cx } from '@/shared/lib/cx'
import type { Picture } from '../../linnworks.types'
import styles from './PhoneStage.module.css'

/** An app's real screens in their phones: one picture, or three with the first one in front. */
export function PhoneStage({ images }: { images: Picture[] }) {
  return (
    <div className={cx(styles.stage, images.length > 1 && styles.three)} data-motion="reveal-right">
      <svg className={styles.back} viewBox="0 0 540 460" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M16 239C11 92 119 14 281 14C437 14 532 101 526 248C521 377 421 446 265 446C108 446 22 377 16 239Z" />
      </svg>
      {images.map(({ alt, ...image }) => (
        <img key={image.src} {...image} alt={alt} />
      ))}
    </div>
  )
}
