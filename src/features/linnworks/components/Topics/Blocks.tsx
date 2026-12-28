import type { Block } from '../../linnworks.types'
import { ScreenshotButton } from '../ConfigureSteps/ScreenshotButton'
import styles from './Topics.module.css'

/** The words, lists and screenshots of one topic or step, in the order of the live page. */
export function Blocks({ blocks, label }: { blocks: Block[]; label: string }) {
  return blocks.map((block, i) => {
    if ('image' in block) return <ScreenshotButton key={i} image={block.image} label={label} />
    if ('label' in block)
      return (
        <p key={i} className={styles.label} data-motion="point">
          {block.label}
        </p>
      )
    if ('text' in block)
      return (
        <p key={i} className={styles.text} data-motion="point">
          {block.text}
        </p>
      )
    const List = 'steps' in block ? 'ol' : 'ul'
    return (
      <List key={i} className={styles.list}>
        {('steps' in block ? block.steps : block.list).map(item => (
          <li key={item} data-motion="point">
            {item}
          </li>
        ))}
      </List>
    )
  })
}
