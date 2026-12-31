import { Button } from '@/shared/components/ui/Button'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { externalLinkProps } from '@/shared/lib/externalLink'
import { keepWhole } from '@/shared/lib/keepWhole'
import type { Picture, Step } from '../../linnworks.types'
import { Stepper } from '../Stepper'
import { Blocks } from '../Topics/Blocks'
import styles from './ConfigureSteps.module.css'
import { ScreenshotButton } from './ScreenshotButton'

interface Props {
  kicker?: string
  heading: string
  lead?: string
  steps: Step[]
  /** Where the app is installed from, shown under the list of steps. */
  installUrl?: string
  /** On a white background; used to keep the sections of a long page alternating. */
  plain?: boolean
}

const isPhone = (picture?: Picture) => Boolean(picture && picture.height > picture.width)

/** The setup, one step at a time, with its screenshots. A picture of a phone stands beside the words. */
export function ConfigureSteps({ kicker, heading, lead, steps, installUrl, plain }: Props) {
  const items = steps.map(({ title, text, image, blocks }, i) => ({
    title,
    content: (
      <div className={cx(styles.content, isPhone(image) && styles.phone)}>
        {(text || blocks) && (
          <div className={styles.words}>
            {text && <p>{text}</p>}
            {blocks && <Blocks blocks={blocks} label={`Step ${i + 1}: ${title}`} />}
          </div>
        )}
        {/* Wide screenshots are small here, so each opens in an in-page lightbox */}
        {image && <ScreenshotButton image={image} label={`Step ${i + 1}: ${title}`} />}
      </div>
    ),
  }))

  return (
    <RevealSection className={cx(!plain && styles.section)} aria-labelledby="configure-heading">
      <div className="wrap">
        <div className={cx(styles.head, lead && styles.split)}>
          <div>
            {kicker && (
              <p className={styles.eyebrow} data-motion="reveal">
                {kicker}
              </p>
            )}
            <SectionIntro id="configure-heading" heading={heading} />
          </div>
          {lead && <p data-motion="reveal">{keepWhole(lead)}</p>}
        </div>
        <Stepper
          items={items}
          unit="Step"
          action={
            installUrl && (
              <Button href={installUrl} {...externalLinkProps(installUrl)}>
                Install Now
              </Button>
            )
          }
        />
      </div>
    </RevealSection>
  )
}
