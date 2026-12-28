import { cx } from '@/shared/lib/cx'
import { people, Person } from '@/shared/components/ui/People'
import styles from './AskScene.module.css'

interface AskSceneProps {
  who: keyof typeof people
  answers: number
}

/** Someone with a question. Each time an answer opens, the question mark turns into a tick. */
export function AskScene({ who, answers }: AskSceneProps) {
  return (
    <svg className={styles.scene} viewBox="0 0 400 300" focusable="false">
      <circle className={styles.disc} cx="180" cy="160" r="132" />
      <g transform="translate(160 142) scale(1.18)">
        <Person look={people[who]} />
      </g>
      <path className={styles.desk} d="M20 277H380" />
      <path className={styles.handle} d="M322 248H327A7 7 0 0 1 327 262H322" />
      <path className={styles.mug} d="M296 242H323V262A8 8 0 0 1 315 270H304A8 8 0 0 1 296 262Z" />
      <path className={styles.book} d="M36 258H92V270H36Z" />
      <path className={styles.bookTop} d="M42 247H88V258H42Z" />

      <path className={styles.bubble} d="M262 28H346A24 24 0 0 1 370 52V104A24 24 0 0 1 346 128H266L236 146L242 116A24 24 0 0 1 238 104V52A24 24 0 0 1 262 28Z" />
      {/* A new key plays the change again */}
      <g key={answers} className={cx(answers > 0 && styles.answered)}>
        <g className={styles.question}>
          <path d="M288 66C288 47 321 47 321 66C321 79 304.500 78 304.500 91" />
          <path d="M304.500 105V105.200" />
        </g>
        <g className={styles.tick}>
          <circle cx="304" cy="78" r="32" />
          <path d="M289 79L300 90L320 67" pathLength={1} />
        </g>
      </g>
    </svg>
  )
}
