import { Button } from '@/shared/components/ui/Button'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { pageHref, routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { keepWhole } from '@/shared/lib/keepWhole'
import { founder } from '../../data/content'
import { Photo } from '@/shared/components/ui/Photo'
import styles from './Founder.module.css'

export function Founder() {
  return (
    <RevealSection className={styles.section} aria-labelledby="founder-heading">
      <div className={cx('wrap', styles.grid)}>
        <div className={styles.portrait} data-motion="reveal">
          <Photo
            className={styles.frame}
            src="/about-us/vinod-kotecha"
            alt="Vinod Kotecha"
            width={960}
            height={1195}
          />
        </div>
        <div>
          <SectionIntro id="founder-heading" kicker={founder.kicker} heading={founder.heading} />
          <div className={cx('prose', styles.text)} data-motion="reveal" data-delay="0.1">
            {founder.paragraphs.map(text => (
              <p key={text}>{keepWhole(text)}</p>
            ))}
            <Button href={pageHref(routes.contactUs)}>{founder.button}</Button>
          </div>
        </div>
      </div>
    </RevealSection>
  )
}
