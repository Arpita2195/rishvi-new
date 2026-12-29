import type { ReactNode } from 'react'
import { Button } from '@/shared/components/ui/Button'
import { FlowLines } from '@/shared/components/ui/FlowLines'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { externalLinkProps } from '@/shared/lib/externalLink'
import styles from './CategoryHero.module.css'

interface Props {
  content: {
    kicker: string
    heading: string
    paragraphs: string[]
    action?: { label: string; href: string }
  }
  /** The page's one drawing, beside the words. */
  drawing: ReactNode
}

/** The top of a category page: the words beside its drawing. */
export function CategoryHero({ content, drawing }: Props) {
  return (
    <RevealSection className={styles.section} aria-labelledby="category-heading">
      <FlowLines className={styles.lines} />
      <div className={cx('wrap', styles.grid)}>
        <div>
          <SectionIntro id="category-heading" kicker={content.kicker} heading={content.heading} />
          <div className={cx('prose', styles.text)} data-motion="reveal-left" data-delay="0.08">
            {content.paragraphs.map(text => (
              <p key={text}>{text}</p>
            ))}
          </div>
          {content.action && (
            <div className={styles.action} data-motion="pop" data-delay="0.15">
              <Button href={content.action.href} {...externalLinkProps(content.action.href)}>
                {content.action.label}
              </Button>
            </div>
          )}
        </div>
        {drawing}
      </div>
    </RevealSection>
  )
}
