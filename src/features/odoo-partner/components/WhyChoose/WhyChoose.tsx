import { Check } from 'lucide-react'
import { BuildOnScroll } from '@/shared/components/ui/BuildOnScroll'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { whyChoose } from '../../data/content'
import { PlanScene } from './PlanScene'
import styles from './WhyChoose.module.css'

export function WhyChoose() {
  return (
    <RevealSection className={styles.section} aria-labelledby="why-choose-heading">
      <div className={cx('wrap', styles.grid)}>
        <BuildOnScroll className={styles.scene}>
          <PlanScene />
        </BuildOnScroll>
        <div>
          <SectionIntro id="why-choose-heading" kicker={whyChoose.kicker} heading={whyChoose.heading} />
          <div data-motion="reveal" data-delay="0.1">
            {whyChoose.paragraphs.map(text => (
              <p key={text} className={styles.text}>
                {text}
              </p>
            ))}
            <ul className={styles.points}>
              {whyChoose.points.map(point => (
                <li key={point} className={styles.point}>
                  <span className={styles.tick} aria-hidden="true">
                    <Check size={16} strokeWidth={3} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </RevealSection>
  )
}
