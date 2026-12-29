import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { Button } from '@/shared/components/ui/Button'
import { cx } from '@/shared/lib/cx'
import { externalLinkProps } from '@/shared/lib/externalLink'
import type { Picture, Step } from '../../linnworks.types'
import { Blocks } from '../Topics/Blocks'
import styles from './ConfigureSteps.module.css'
import { ConfigureStepsMotion } from './ConfigureStepsMotion'
import { ScreenshotButton } from './ScreenshotButton'

interface Props {
  kicker?: string
  heading: string
  lead?: string
  steps: Step[]
  /** Where the app is installed from, shown under the last step. */
  installUrl?: string
  /** On a white background; used to keep the sections of a long page alternating. */
  plain?: boolean
}

const isPhone = ({ height, width }: Picture) => height > width

const pictures = ({ image, blocks = [] }: Step) => [...(image ? [image] : []), ...blocks.flatMap(block => ('image' in block ? [block.image] : []))]

/** The setup, step by step, with the screenshots. Pictures of a phone stand beside the words, two or three steps in a row. */
export function ConfigureSteps({ kicker, heading, lead, steps, installUrl, plain }: Props) {
  const shown = steps.flatMap(pictures)
  // The narrow cards hold a heading, a sentence and pictures; steps with lists or longer text need the full width
  const brief = steps.every(({ blocks = [] }) => blocks.every(block => 'image' in block))
  const phones = brief && shown.length > 0 && shown.every(isPhone)
  const single = steps.every(step => pictures(step).length < 2)

  return (
    <RevealSection className={cx(!plain && styles.section)} aria-labelledby="configure-heading">
      <div className="wrap">
        <SectionIntro id="configure-heading" kicker={kicker} heading={heading} lead={lead} centered />
        <ConfigureStepsMotion className={cx(styles.track, phones && styles.phones, phones && single && styles.three)}>
          <span className={styles.rail} aria-hidden="true">
            <span className={styles.fill} data-motion="fill" />
          </span>
          <ol className={styles.list}>
            {steps.map(({ title, text, image, blocks }, i) => (
              <li key={`${i}-${title}`} className={styles.step} data-motion="step">
                <span className={styles.number} aria-hidden="true">
                  {i + 1}
                </span>
                <div className={styles.body} data-motion="reveal-right">
                  <div>
                    <p className={styles.label}>Step {i + 1}</p>
                    <h3>{title}</h3>
                    {text && <p>{text}</p>}
                  </div>
                  {/* Wide screenshots are small here, so each opens in an in-page lightbox */}
                  {image && <ScreenshotButton image={image} label={`Step ${i + 1}: ${title}`} />}
                  {blocks && <Blocks blocks={blocks} label={`Step ${i + 1}: ${title}`} />}
                </div>
              </li>
            ))}
          </ol>
        </ConfigureStepsMotion>
        {installUrl && (
          <div className={styles.install} data-motion="pop">
            <Button href={installUrl} {...externalLinkProps(installUrl)}>
              Install Now
            </Button>
          </div>
        )}
      </div>
    </RevealSection>
  )
}
