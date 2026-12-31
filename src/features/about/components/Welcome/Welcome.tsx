import { Button } from '@/shared/components/ui/Button'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { pageHref, routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { keepWhole } from '@/shared/lib/keepWhole'
import { partnerLogos, welcome } from '../../data/content'
import { OrderScene } from './OrderScene'
import styles from './Welcome.module.css'

export function Welcome() {
  return (
    <RevealSection className={styles.section} aria-labelledby="welcome-heading">
      <div className={cx('wrap', styles.grid)}>
        <div>
          <SectionIntro id="welcome-heading" kicker={welcome.kicker} heading={welcome.heading} />
          <div className={styles.text} data-motion="reveal" data-delay="0.1">
            {welcome.paragraphs.map(text => (
              <p key={text}>{keepWhole(text)}</p>
            ))}
            <div className={styles.actions}>
              <Button href={pageHref(routes.booking)}>{welcome.button}</Button>
              <Button href={pageHref(routes.services)} className={styles.second}>
                {welcome.secondButton}
              </Button>
            </div>
            <ul className={styles.logos}>
              {partnerLogos.map(({ image, ...logo }) => (
                <li key={image}>
                  <img src={image} {...logo} />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <OrderScene />
      </div>
    </RevealSection>
  )
}
