import { cx } from '@/shared/lib/cx'
import { values } from '../../data/content'
import { CheckList } from '../CheckList'
import { Photo } from '../Photo'
import { RevealSection } from '../RevealSection'
import styles from './Values.module.css'

export function Values() {
  return (
    <RevealSection className={styles.section} aria-label="Our values">
      <div className={cx('wrap', styles.grid)}>
        <div className={styles.visual} data-motion="reveal">
          <Photo
            className={styles.photo}
            src="/about-us/team-celebrating"
            alt="Colleagues celebrating success in an office"
            width={1280}
            height={853}
          />
        </div>
        <CheckList items={values} />
      </div>
    </RevealSection>
  )
}
