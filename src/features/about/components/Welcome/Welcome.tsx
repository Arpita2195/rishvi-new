import { ArrowRight } from 'lucide-react'
import { Button } from '@/shared/components/ui/Button'
import { site } from '@/shared/config/site'
import { cx } from '@/shared/lib/cx'
import { externalLinkProps } from '@/shared/lib/externalLink'
import { welcome } from '../../data/content'
import { Photo } from '../Photo'
import { RevealSection } from '../RevealSection'
import { SectionIntro } from '../SectionIntro'
import styles from './Welcome.module.css'

export function Welcome() {
  return (
    <RevealSection className={styles.section} aria-labelledby="welcome-heading">
      <div className={cx('wrap', styles.grid)}>
        <div>
          <SectionIntro id="welcome-heading" kicker={welcome.kicker} heading={welcome.heading} />
          <div className={styles.text} data-motion="reveal" data-delay="0.2">
            {welcome.paragraphs.map(text => (
              <p key={text}>{text}</p>
            ))}
            <Button href={site.linnworksCustomUrl} {...externalLinkProps(site.linnworksCustomUrl)}>
              {welcome.button}
              <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
            </Button>
          </div>
        </div>
        <div className={styles.photos} data-motion="reveal">
          <Photo
            className={styles.back}
            src="/about-us/team-meeting"
            alt="Team meeting around a table with laptops"
            width={1080}
            height={795}
          />
          <Photo
            className={styles.front}
            src="/about-us/office"
            alt="Colleagues working at desks in a modern office"
            width={1080}
            height={701}
          />
        </div>
      </div>
    </RevealSection>
  )
}
