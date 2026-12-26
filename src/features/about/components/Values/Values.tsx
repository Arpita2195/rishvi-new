import { CheckList } from '@/shared/components/ui/CheckList'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { cx } from '@/shared/lib/cx'
import { values } from '../../data/content'
import { ValuesStory, ValuesStoryMotion } from '../ValuesStory'
import styles from './Values.module.css'

export function Values() {
  return (
    <RevealSection className={styles.section} aria-label="Our values">
      <ValuesStoryMotion className={cx('wrap', styles.grid)}>
        <div className={styles.visual}>
          <ValuesStory />
        </div>
        <CheckList items={values} />
      </ValuesStoryMotion>
    </RevealSection>
  )
}
