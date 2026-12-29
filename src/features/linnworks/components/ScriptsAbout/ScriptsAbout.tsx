import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import type { ReactNode } from 'react'
import { Strengths } from '../Strengths'
import styles from './ScriptsAbout.module.css'

interface Props {
  about: { kicker?: string; heading?: string; paragraphs: string[] }
  drawing: ReactNode
  strengths: { title: string; text: string }[]
}

/** How Rishvi helps in a category, with three highlights. */
export function ScriptsAbout({ about, drawing, strengths }: Props) {
  return (
    <RevealSection className={styles.section} aria-labelledby={about.heading ? 'about-scripts-heading' : undefined}>
      <div className="wrap">
        <div className={styles.grid}>
          {drawing}
          <div>
            {about.heading && (
              <SectionIntro id="about-scripts-heading" kicker={about.kicker} heading={about.heading} />
            )}
            <div className={cx('prose', styles.text)} data-motion="reveal-right" data-delay="0.1">
              {about.paragraphs.map(text => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </div>
        </div>
        <Strengths items={strengths} />
      </div>
    </RevealSection>
  )
}
