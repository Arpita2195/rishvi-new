import { cx } from '@/shared/lib/cx'
import { visionMission } from '../../data/content'
import { RevealSection } from '../RevealSection'
import { SectionIntro } from '../SectionIntro'
import { MissionScene, VisionScene } from './Scenes'
import styles from './VisionMission.module.css'
import { VisionMissionMotion } from './VisionMissionMotion'

const cards = [
  { ...visionMission.vision, Scene: VisionScene, tone: styles.vision },
  { ...visionMission.mission, Scene: MissionScene, tone: styles.mission },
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
        <VisionMissionMotion className={styles.grid}>
          {cards.map(({ title, text, Scene, tone }, i) => (
            <div key={title} className={styles.cell} data-motion="reveal" data-delay={i * 0.1}>
              <article className={cx(styles.card, tone)}>
                <Scene />
                <div className={styles.body}>
                  <h3 className={styles.title}>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            </div>
          ))}
        </VisionMissionMotion>
      </div>
    </RevealSection>
  )
}
