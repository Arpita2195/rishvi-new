import { Banner } from '@/shared/components/sections/Banner'
import { BuildOnLoad } from '@/shared/components/ui/BuildOnScroll'
import { keepWhole } from '@/shared/lib/keepWhole'
import { drawings } from '../drawings'
import type { MarketingPage } from '../marketing-pages.types'
import { ActionButton } from './ActionButton'
import styles from './Hero.module.css'

type HeroProps = NonNullable<MarketingPage['hero']> & { title: string }

/** The banner of a page that opens with its message: text and buttons beside a drawing. */
export function Hero({ title, label, heading, lead, buttons, drawing }: HeroProps) {
  const Scene = drawings[drawing]
  return (
    <Banner
      title={title}
      label={label}
      heading={heading}
      drawing={
        <BuildOnLoad className={styles.scene}>
          <Scene />
        </BuildOnLoad>
      }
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
