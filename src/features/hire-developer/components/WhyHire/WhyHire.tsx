import { ArrowRight } from 'lucide-react'
import { Button } from '@/shared/components/ui/Button'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { pageHref, routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { whyHire } from '../../data/content'
import { BuildOnScroll } from '../BuildOnScroll'
import { TeamScene } from './TeamScene'
import styles from './WhyHire.module.css'

export function WhyHire() {
  return (
    <RevealSection className={styles.section} aria-labelledby="why-hire-heading">
      <div className={cx('wrap', styles.grid)}>
        <div>
          <SectionIntro id="why-hire-heading" kicker={whyHire.kicker} heading={whyHire.heading} />
          <div className={styles.text} data-motion="reveal" data-delay="0.1">
            <p>{whyHire.text}</p>
            <Button href={pageHref(routes.contactUs)}>
              {whyHire.button}
              <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
            </Button>
          </div>
        </div>
        <BuildOnScroll className={styles.scene}>
          <TeamScene />
        </BuildOnScroll>
      </div>
    </RevealSection>
  )
}
