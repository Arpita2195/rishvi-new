import { cx } from '@/shared/lib/cx'
import type { Picture } from '../../linnworks.types'
import { Drift } from '@/shared/components/ui/Drift'
import styles from './GuideIntro.module.css'

/** The overlapping pictures at the top of a page; with the scroll the front one moves further. */
export function Photos({ images }: { images: Picture[] }) {
  return (
    <div className={styles.photos}>
      {images.map(({ alt, ...image }, i) => (
        <Drift key={image.src} distance={i ? 34 : 12} className={cx(styles.slot, i > 0 && styles.second)}>
          <img {...image} alt={alt} className={styles.photo} data-motion="reveal-right" data-delay={i * 0.12} />
        </Drift>
      ))}
    </div>
  )
}
