import { cx } from '@/shared/lib/cx'
import type { TextItem } from '@/shared/types/content'
import { keepWhole } from '@/shared/lib/keepWhole'
import { Automation, Channels, Integrations, Reporting, Support, TrackRecord } from './scenes'
import { WhyMosaicMotion } from './WhyMosaicMotion'
import styles from './WhyMosaic.module.css'

/** One drawing per reason, in the order of the texts. */
const tiles = [
  { Scene: Integrations, look: cx(styles.wide, styles.dark) },
  { Scene: Automation, look: styles.narrow },
  { Scene: Reporting, look: styles.narrow },
  { Scene: Channels, look: cx(styles.wide, styles.bright) },
  { Scene: TrackRecord, look: cx(styles.wide, styles.soft) },
  { Scene: Support, look: styles.narrow },
] as const

/** The reasons to choose Rishvi: a mosaic in which every reason has its own small scene. */
export function WhyMosaic({ reasons }: { reasons: readonly TextItem[] }) {
  return (
    <WhyMosaicMotion className={styles.mosaic}>
      {tiles.map(({ Scene, look }, i) => {
        const reason = reasons[i]
        return (
          reason && (
            <li key={reason.title} className={cx(styles.tile, look)} data-motion="tile">
              <div className={styles.copy}>
                <h3 className={styles.title}>{keepWhole(reason.title)}</h3>
                <p className={styles.text}>{keepWhole(reason.text)}</p>
              </div>
              <div className={styles.scene} aria-hidden="true">
                <Scene />
              </div>
            </li>
          )
        )
      })}
    </WhyMosaicMotion>
  )
}
