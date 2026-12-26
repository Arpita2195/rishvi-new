import { cx } from '@/shared/lib/cx'
import { whyUs } from '../../data/content'
import { CheckList } from '../CheckList'
import { RevealSection } from '../RevealSection'
import { SectionIntro } from '../SectionIntro'
import { WhyUsMotion, WhyUsScene } from '../WhyUsScene'
import styles from './WhyUs.module.css'

export function WhyUs() {
  return (
    <RevealSection className={styles.section} aria-labelledby="why-us-heading">
      <WhyUsMotion className={cx('wrap', styles.grid)}>
        <div>
          <SectionIntro id="why-us-heading" kicker={whyUs.kicker} heading={whyUs.heading} />
          <div className={styles.list}>
            <CheckList items={whyUs.items} />
          </div>
        </div>
        <WhyUsScene />
      </WhyUsMotion>
    </RevealSection>
  )
}
