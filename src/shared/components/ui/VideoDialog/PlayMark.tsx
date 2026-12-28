import { Play } from 'lucide-react'
import styles from './VideoDialog.module.css'

/** The round play sign on a button that opens a video. */
export function PlayMark() {
  return (
    <span className={styles.play} aria-hidden="true">
      <Play size={24} fill="currentColor" strokeWidth={0} />
    </span>
  )
}
