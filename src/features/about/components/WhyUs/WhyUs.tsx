import { cx } from '@/shared/lib/cx'
import { whyUs } from '../../data/content'
import { CheckList } from '../CheckList'
import { Photo } from '../Photo'
import { RevealSection } from '../RevealSection'
import { SectionIntro } from '../SectionIntro'
import styles from './WhyUs.module.css'

export function WhyUs() {
  return (
    <RevealSection className={styles.section} aria-labelledby="why-us-heading">
      <div className={cx('wrap', styles.grid)}>
        <div>
          <SectionIntro id="why-us-heading" kicker={whyUs.kicker} heading={whyUs.heading} />
          <div className={styles.list}>
            <CheckList items={whyUs.items} />
          </div>
        </div>
        <div data-motion="reveal">
          <Photo
            className={styles.photo}
            src="/about-us/working-together"
            alt="Two colleagues working together at a desk"
            width={1000}
            height={952}
          />
        </div>
      </div>
    </RevealSection>
  )
}
