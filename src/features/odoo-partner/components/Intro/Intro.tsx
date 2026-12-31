import { Quote } from 'lucide-react'
import { BuildOnLoad } from '@/shared/components/ui/BuildOnScroll'
import { Button } from '@/shared/components/ui/Button'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { pageHref, routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { keepWhole } from '@/shared/lib/keepWhole'
import { intro } from '../../data/content'
import styles from './Intro.module.css'
import { ModulesScene } from './ModulesScene'

export function Intro() {
  return (
    <RevealSection className={styles.section} aria-labelledby="intro-heading">
      <div className={cx('wrap', styles.grid)}>
        <div>
          <SectionIntro id="intro-heading" kicker={intro.kicker} heading={intro.heading} />
          <div data-motion="reveal" data-delay="0.1">
            {intro.paragraphs.map(text => (
              <p key={text} className={styles.text}>
                {keepWhole(text)}
              </p>
            ))}
            <blockquote className={styles.quote}>
              <Quote className={styles.mark} size={22} fill="currentColor" strokeWidth={0} aria-hidden="true" />
              {intro.quote}
            </blockquote>
            <div className={styles.actions}>
              <Button href={pageHref(routes.contactUs)}>{intro.button}</Button>
              <Button href={pageHref(routes.docsOdooIntegration)} className={styles.second}>
                {intro.secondButton}
              </Button>
            </div>
          </div>
        </div>
        <div className={styles.visualCol}>
          <BuildOnLoad className={styles.scene}>
            <ModulesScene />
          </BuildOnLoad>
          <ul className={styles.logos} aria-label="Certifications and partnerships">
            {intro.certificates.map(({ image, width, height, alt }) => (
              <li key={image}>
                <img src={image} alt={alt} width={width} height={height} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </RevealSection>
  )
}
