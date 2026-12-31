import { Button } from '@/shared/components/ui/Button'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { site } from '@/shared/config/site'
import { externalLinkProps } from '@/shared/lib/externalLink'
import { popular, popularServices } from '../../data/popularServices'
import { CardStack } from './CardStack'
import styles from './PopularServices.module.css'

export function PopularServices() {
  return (
    <RevealSection className={styles.section} aria-labelledby="popular-services-heading">
      <div className="wrap">
        <div className={styles.panel}>
          <div className={styles.copy}>
            <SectionIntro id="popular-services-heading" kicker={popular.kicker} heading={popular.heading} lead={popular.lead} />
            <div data-motion="reveal" data-delay="0.15">
              <Button href={site.linnworksCustomUrl} {...externalLinkProps(site.linnworksCustomUrl)}>
                {popular.button}
              </Button>
            </div>
          </div>
          <CardStack services={popularServices} hint={popular.hint} />
        </div>
      </div>
    </RevealSection>
  )
}
