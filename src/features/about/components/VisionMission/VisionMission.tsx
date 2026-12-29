import { Eye, Target } from 'lucide-react'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { keepWhole } from '@/shared/lib/keepWhole'
import { visionMission } from '../../data/content'
import styles from './VisionMission.module.css'
import { VisionMissionMotion } from './VisionMissionMotion'

const columns = [
  { ...visionMission.vision, Icon: Eye, motion: styles.eye },
  { ...visionMission.mission, Icon: Target, motion: styles.target },
]

export function VisionMission() {
  return (
    <RevealSection className={styles.section} aria-labelledby="vision-heading">
      <div className="wrap">
        <SectionIntro
          id="vision-heading"
          heading={visionMission.heading}
          lead={visionMission.lead}
          centered
        />
        <VisionMissionMotion className={styles.panel}>
          <span className={styles.accent} data-motion="accent" aria-hidden="true" />
          <span className={styles.highlight} aria-hidden="true" />
          <span className={styles.divider} data-motion="divider" aria-hidden="true" />
          {columns.map(({ title, text, Icon, motion }) => (
            <article key={title} className={cx('prose', styles.column)} data-motion="column">
              <span className={styles.glow} data-motion="glow" aria-hidden="true" />
              <Icon className={cx(styles.icon, motion)} size={32} strokeWidth={1.5} aria-hidden="true" />
              <h3 className={styles.title}>{keepWhole(title)}</h3>
              <p>{keepWhole(text)}</p>
            </article>
          ))}
        </VisionMissionMotion>
      </div>
    </RevealSection>
  )
}
