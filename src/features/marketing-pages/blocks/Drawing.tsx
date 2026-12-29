import Image from 'next/image'
import { BuildOnLoad, BuildOnScroll } from '@/shared/components/ui/BuildOnScroll'
import { cx } from '@/shared/lib/cx'
import { drawings, type DrawingName } from '../drawings'
import type { Picture } from '../marketing-pages.types'
import styles from './Drawing.module.css'

interface DrawingProps {
  name: DrawingName | Picture
  className?: string
  /** For a drawing at the top of the page. */
  atOnce?: boolean
  /** For a picture in a card that already fades in. */
  still?: boolean
  /** For screen readers, when the drawing shows words or logos. */
  text?: string
}

/** A drawing that builds up with the scroll, or at once when the page opens with it. Or a picture, in a frame. */
export function Drawing({ name, className, atOnce, still, text }: DrawingProps) {
  if (typeof name !== 'string') {
    return (
      <div className={cx(className, styles.picture)} data-motion={atOnce || still ? undefined : 'reveal'}>
        <Image {...name} alt={name.alt} sizes="(max-width: 960px) 94vw, 720px" preload={atOnce} />
      </div>
    )
  }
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
