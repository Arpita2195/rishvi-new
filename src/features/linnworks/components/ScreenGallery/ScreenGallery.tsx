import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import type { Picture } from '../../linnworks.types'
import { ScreenshotButton } from '../ConfigureSteps/ScreenshotButton'
import { GlowList, glowStyles } from '@/shared/components/ui/GlowList'
import styles from './ScreenGallery.module.css'

interface Props {
  kicker: string
  heading: string
  screens: { title: string; text: string; image: Picture }[]
}

/** An app's screens, three in a row, each opening in full. */
export function ScreenGallery({ kicker, heading, screens }: Props) {
  return (
    <RevealSection className={styles.section} aria-labelledby="screens-heading">
      <div className="wrap">
        <SectionIntro id="screens-heading" kicker={kicker} heading={heading} centered />
        <GlowList className={styles.grid}>
          {screens.map(({ title, text, image }, i) => (
            <li key={title} data-motion="reveal" data-delay={(i % 3) * 0.06}>
              <div className={cx(styles.card, glowStyles.card)} data-motion="card">
                <span className={glowStyles.glow} data-motion="glow" aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
                <ScreenshotButton image={image} label={title} />
              </div>
            </li>
          ))}
        </GlowList>
      </div>
    </RevealSection>
  )
}
