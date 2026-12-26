import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { howWeWork, steps } from '../../data/content'
import { Blocks, Checks, Plan, SetupMap } from './drawings'
import styles from './HowWeWork.module.css'
import { HowWeWorkMotion } from './HowWeWorkMotion'

/** In the order of the steps. The last one is the first map again, with its gaps closed. */
const drawings = [
  <SetupMap key="consultation" />,
  <Plan key="proposal" />,
  <Blocks key="development" />,
  <Checks key="testing" />,
  <SetupMap key="deployment" live />,
]

/**
 * On wide screens the section stays in place while one screen shows step after step.
 * Otherwise it is a normal list with a finished drawing for each step.
 */
export function HowWeWork() {
  return (
    <RevealSection className={styles.section} aria-labelledby="how-we-work-heading">
      <HowWeWorkMotion className={styles.track}>
        <div className={styles.stage} data-motion="stage">
          <div className={cx('wrap', styles.body)}>
            <SectionIntro
              id="how-we-work-heading"
              kicker={howWeWork.kicker}
              heading={howWeWork.heading}
              lead={howWeWork.lead}
            />
            <div className={styles.screen} aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <ol className={styles.steps}>
              {steps.map(({ title, text }, i) => (
                <li key={title} className={styles.step} data-motion="step">
                  <div className={styles.text}>
                    <span className={styles.line} data-motion="line" aria-hidden="true" />
                    <h3 className={styles.title}>{title}</h3>
                    <p>{text}</p>
                  </div>
                  <div className={styles.drawing} data-motion="drawing" aria-hidden="true">
                    {drawings[i]}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </HowWeWorkMotion>
    </RevealSection>
  )
}
