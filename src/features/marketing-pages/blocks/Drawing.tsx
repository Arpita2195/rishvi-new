import { BuildOnLoad, BuildOnScroll } from '@/shared/components/ui/BuildOnScroll'
import { drawings, type DrawingName } from '../drawings'
import styles from './Drawing.module.css'

interface DrawingProps {
  name: DrawingName
  className?: string
  /** For a drawing at the top of the page. */
  atOnce?: boolean
  /** For screen readers, when the drawing shows words or logos. */
  text?: string
}

/** A drawing that builds up with the scroll, or at once when the page opens with it. */
export function Drawing({ name, className, atOnce, text }: DrawingProps) {
  const Scene = drawings[name]
  const Build = atOnce ? BuildOnLoad : BuildOnScroll
  return (
    <>
      <Build className={className}>
        <Scene />
      </Build>
      {text && <p className={styles.text}>{text}</p>}
    </>
  )
}
