import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { howWeWork, steps } from '../../data/content'
import { Blocks, Checks, Plan, SetupMap } from './drawings'
import styles from './HowWeWork.module.css'
import { Steps } from './Steps'

/** In the order of the steps. The last one is the first map again, with its gaps closed. */
const drawings = [
  <SetupMap key="consultation" />,
  <Plan key="proposal" />,
  <Blocks key="development" />,
  <Checks key="testing" />,
  <SetupMap key="deployment" live />,
]

export function HowWeWork() {
  return (
    <RevealSection className={styles.section} aria-labelledby="how-we-work-heading">
      <div className={cx('wrap', styles.grid)}>
        <div className={styles.intro}>
          <SectionIntro
            id="how-we-work-heading"
            kicker={howWeWork.kicker}
            heading={howWeWork.heading}
            lead={howWeWork.lead}
          />
        </div>
        <Steps steps={steps} drawings={drawings} />
      </div>
    </RevealSection>
  )
}
