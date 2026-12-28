import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { keepWhole } from '@/shared/lib/keepWhole'
import { journey, steps } from '../../data/content'
import { Folder } from './Folder'
import styles from './Journey.module.css'
import { JourneyMotion } from './JourneyMotion'
import { ROAD, roadPath } from './road'
import { stations } from './stations'

const width = ROAD.columns * ROAD.column

function Road({ stroke }: { stroke: string }) {
  return (
    <svg viewBox={`0 0 ${width} ${ROAD.height}`} preserveAspectRatio="none" focusable="false">
      <path d={roadPath} stroke={stroke} />
    </svg>
  )
}

export function Journey() {
  return (
    <RevealSection className={styles.section} aria-labelledby="journey-heading">
      <div className="wrap">
        <div className={styles.intro}>
          <SectionIntro
            id="journey-heading"
            kicker={journey.kicker}
            heading={journey.heading}
            lead={journey.lead}
            centered
          />
        </div>
        <JourneyMotion className={styles.journey}>
          <div className={styles.road} data-motion="road" aria-hidden="true">
            <Road stroke="var(--violet-soft)" />
            <div className={styles.done} data-motion="done">
              <svg className={styles.defs} focusable="false">
                <linearGradient id="journey-road" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={width} y2="0">
                  <stop stopColor="var(--blue)" />
                  <stop stopColor="var(--violet)" offset="1" />
                </linearGradient>
              </svg>
              <Road stroke="url(#journey-road)" />
            </div>
          </div>
          <ol className={styles.steps}>
            {steps.map(({ title, text }, i) => {
              const Station = stations[i]
              return (
                <li key={title} className={styles.step} data-motion="step">
                  <div className={styles.station} aria-hidden="true">
                    <Station />
                  </div>
                  <div className={styles.copy}>
                    <h3 className={styles.title}>{keepWhole(title)}</h3>
                    <p className={styles.text}>{keepWhole(text)}</p>
                  </div>
                </li>
              )
            })}
          </ol>
          <div className={styles.folder} data-motion="folder" aria-hidden="true">
            <Folder />
          </div>
        </JourneyMotion>
      </div>
    </RevealSection>
  )
}
