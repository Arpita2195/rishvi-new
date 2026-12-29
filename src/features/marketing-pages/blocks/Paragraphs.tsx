import { cx } from '@/shared/lib/cx'
import styles from './Paragraphs.module.css'
import { RichText } from './RichText'

/** The text of a block. */
export function Paragraphs({ texts, className }: { texts: readonly string[]; className?: string }) {
  return (
    <div className={cx('prose', styles.text, className)}>
      {texts.map(text => (
        <p key={text} data-motion="reveal">
          <RichText>{text}</RichText>
        </p>
      ))}
    </div>
  )
}
