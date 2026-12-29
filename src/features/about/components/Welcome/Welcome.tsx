import { Button } from '@/shared/components/ui/Button'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { site } from '@/shared/config/site'
import { cx } from '@/shared/lib/cx'
import { externalLinkProps } from '@/shared/lib/externalLink'
import { keepWhole } from '@/shared/lib/keepWhole'
import { welcome } from '../../data/content'
import { OrderScene } from './OrderScene'
import styles from './Welcome.module.css'

export function Welcome() {
  return (
    <RevealSection className={styles.section} aria-labelledby="welcome-heading">
      <div className={cx('wrap', styles.grid)}>
        <div>
          <SectionIntro id="welcome-heading" kicker={welcome.kicker} heading={welcome.heading} />
          <div className={cx('prose', styles.text)} data-motion="reveal" data-delay="0.1">
            {welcome.paragraphs.map(text => (
              <p key={text}>{keepWhole(text)}</p>
            ))}
            <Button href={site.linnworksCustomUrl} {...externalLinkProps(site.linnworksCustomUrl)}>
              {welcome.button}
            </Button>
          </div>
        </div>
        <OrderScene />
      </div>
    </RevealSection>
  )
}
