import { ArrowRight } from 'lucide-react'
import { Button } from '@/shared/components/ui/Button'
import { FlowLines } from '@/shared/components/ui/FlowLines'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { pageHref, routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { intro } from '../../data/content'
import { EditorScene } from './EditorScene'
import styles from './Intro.module.css'

export function Intro() {
  return (
    <RevealSection className={styles.section} aria-labelledby="intro-heading">
      <FlowLines className={styles.lines} />
      <div className={cx('wrap', styles.grid)}>
        <div>
          <SectionIntro id="intro-heading" kicker={intro.kicker} heading={intro.heading} />
          <div className={styles.text} data-motion="reveal" data-delay="0.1">
            {intro.paragraphs.map(text => (
              <p key={text}>{text}</p>
            ))}
            <Button href={pageHref(routes.hireDeveloper)}>
              {intro.button}
              <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
            </Button>
          </div>
        </div>
        <EditorScene />
      </div>
    </RevealSection>
  )
}
