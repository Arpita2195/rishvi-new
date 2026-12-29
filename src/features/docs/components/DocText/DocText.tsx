import { Children, isValidElement, type ReactNode } from 'react'
import { Button } from '@/shared/components/ui/Button'
import { ContentLink, ContentText } from '@/shared/components/ui/ContentLink'
import { pageHref, routes } from '@/shared/config/routes'
import { readSections, type Block, type ContentSection, type Doc } from '@/shared/lib/content'
import { cx } from '@/shared/lib/cx'
import { Steps } from '../Steps'
import styles from './DocText.module.css'
import { BenefitList, PointList } from './lists'

/** In the closing part, the paragraph that starts with a link to Contact Us shows it as the button. */
function ClosingBlock({ block }: { block: Block }) {
  const [first, ...rest] = Children.toArray(block.props.children)
  if (!isValidElement<{ href?: string; children?: ReactNode }>(first) || first.props.href !== routes.contactUs) {
    return block
  }
  return (
    <p className={styles.action}>
      <Button href={pageHref(routes.contactUs)}>{first.props.children}</Button>
      <span>{rest}</span>
    </p>
  )
}

function Section({ section: { id, text, level, blocks } }: { section: ContentSection }) {
  const Tag = level === 2 ? 'h2' : 'h3'
  const heading = (
    <Tag id={id} data-motion="heading">
      {text}
    </Tag>
  )

  if (text === 'Get Started') {
    return (
      <div className={styles.closing} data-motion="reveal">
        <Tag id={id}>{text}</Tag>
        {blocks.map(block => (
          <ClosingBlock key={block.key} block={block} />
        ))}
      </div>
    )
  }
  return (
    <div className={styles.part}>
      {heading}
      {blocks.map(block =>
        text.startsWith('Benefits') && block.type === PointList ? (
          <BenefitList key={block.key}>{block.props.children}</BenefitList>
        ) : (
          block
        ),
      )}
    </div>
  )
}

/** The parts of the file. Its lists get their look from what is in them. */
export function readDocText({ Content }: Doc) {
  // Called, not rendered, so the headings can be read from the result
  return readSections(Content({ components: { a: ContentLink, p: ContentText, ul: PointList, ol: Steps } }))
}

export function DocText({ intro, sections }: ReturnType<typeof readDocText>) {
  return (
    <article className={cx('prose', styles.text)}>
      <div className={styles.intro}>{intro}</div>
      {sections.map(section => (
        <Section key={section.id} section={section} />
      ))}
    </article>
  )
}
