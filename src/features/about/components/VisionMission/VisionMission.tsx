import { Eye, Target } from 'lucide-react'
import { visionMission } from '../../data/content'
import { RevealSection } from '../RevealSection'
import { SectionIntro } from '../SectionIntro'
import styles from './VisionMission.module.css'

const cards = [
  { ...visionMission.vision, Icon: Eye },
  { ...visionMission.mission, Icon: Target },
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
        <div className={styles.grid}>
          {cards.map(({ title, text, Icon }, i) => (
            <div key={title} className={styles.cell} data-motion="reveal" data-delay={i * 0.1}>
              <article className={styles.card}>
                <span className={styles.icon} aria-hidden="true">
                  <Icon size={28} strokeWidth={1.9} />
                </span>
                <h3 className={styles.title}>{title}</h3>
                <p>{text}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  )
}
