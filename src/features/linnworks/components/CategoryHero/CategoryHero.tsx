import type { ReactNode } from 'react'
import { FlowLines } from '@/shared/components/ui/FlowLines'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import type { Picture } from '../../linnworks.types'
import { Drift } from '../Drift'
import styles from './CategoryHero.module.css'

interface Props {
  content: {
    kicker: string
    heading: string
    paragraphs: string[]
    images: Pick<Picture, 'src' | 'alt'>[]
  }
  /** The page's one drawing, beside the words. */
  drawing: ReactNode
}

/** The top of a category page: words and pictures, with its drawing. */
export function CategoryHero({ content, drawing }: Props) {
  return (
    <RevealSection className={styles.section} aria-labelledby="category-heading">
      <FlowLines className={styles.lines} />
      <div className={cx('wrap', styles.grid)}>
        <div>
          <SectionIntro id="category-heading" kicker={content.kicker} heading={content.heading} />
          <div className={styles.text} data-motion="reveal-left" data-delay="0.08">
            {content.paragraphs.map(text => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <div className={styles.photos}>
            {content.images.map(({ src, alt }, i) => (
              <Drift key={src} distance={i === 0 ? 12 : -12}>
                <img src={src} alt={alt} width="1200" height="679" data-motion="reveal" data-delay={i * 0.08} />
              </Drift>
            ))}
          </div>
        </div>
        {drawing}
      </div>
    </RevealSection>
  )
}
