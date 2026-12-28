import { Banner } from '@/shared/components/sections/Banner'
import { keepWhole } from '@/shared/lib/keepWhole'
import type { MarketingPage } from '../marketing-pages.types'
import { ActionButton } from './ActionButton'
import { Drawing } from './Drawing'
import styles from './Hero.module.css'

type HeroProps = NonNullable<MarketingPage['hero']> & { title: string }

/** The banner of a page that opens with its message: text and buttons, and a drawing that stands on the lower edge. */
export function Hero({ title, label, heading, lead, buttons, drawing, drawingText }: HeroProps) {
  return (
    <Banner
      title={title}
      label={label}
      heading={heading}
      foot={<Drawing name={drawing} className={styles.scene} text={drawingText} atOnce />}
    >
      <p className={styles.lead}>{keepWhole(lead)}</p>
      <div className={styles.buttons}>
        {buttons.map(button => (
          <ActionButton key={button.label} {...button} />
        ))}
      </div>
    </Banner>
  )
}
