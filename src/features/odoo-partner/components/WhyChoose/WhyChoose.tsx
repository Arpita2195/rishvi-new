import { Check } from 'lucide-react'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { keepWhole } from '@/shared/lib/keepWhole'
import { whyChoose } from '../../data/content'
import { MeetingScene } from './MeetingScene'
import styles from './WhyChoose.module.css'
import { WhyChooseMotion } from './WhyChooseMotion'

export function WhyChoose() {
  return (
    <RevealSection className={styles.section} aria-labelledby="why-choose-heading">
      <WhyChooseMotion className={cx('wrap', styles.grid)}>
        <div className={styles.scene} data-motion="scene" aria-hidden="true">
          <MeetingScene />
        </div>
        <div>
          <SectionIntro id="why-choose-heading" kicker={whyChoose.kicker} heading={whyChoose.heading} />
          <div data-motion="reveal" data-delay="0.1">
            {whyChoose.paragraphs.map(text => (
              <p key={text} className={cx('prose', styles.text)}>
                {keepWhole(text)}
              </p>
            ))}
            <ul className={styles.points}>
              {whyChoose.points.map((point, i) => (
                <li key={point} className={styles.point} data-motion="point" data-point={i}>
                  <span className={styles.tick} aria-hidden="true">
                    <Check size={16} strokeWidth={3} />
                  </span>
                  <span>{keepWhole(point)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </WhyChooseMotion>
    </RevealSection>
  )
}
