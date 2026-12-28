import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { cx } from '@/shared/lib/cx'
import styles from './SliderControls.module.css'

interface SliderControlsProps {
  previousLabel: string
  nextLabel: string
  /** The accessible name of each item's line. */
  itemLabels: string[]
  active: number
  onMove: (step: 1 | -1) => void
  onSelect: (index: number) => void
  /** For a slider that moves by itself. */
  autoplay?: { stopped: boolean; label: string; onToggle: () => void }
}

/** The round arrows, and one line per item, under every slider. */
export function SliderControls(props: SliderControlsProps) {
  const { previousLabel, nextLabel, itemLabels, active, onMove, onSelect, autoplay } = props
  return (
    <div className={styles.controls}>
      <button type="button" className={styles.arrow} onClick={() => onMove(-1)} aria-label={previousLabel}>
        <ChevronLeft size={20} strokeWidth={2.2} aria-hidden="true" />
      </button>
      <div className={styles.ticks}>
        {itemLabels.map((label, i) => (
          <button
            key={label}
            type="button"
            className={cx(styles.tick, i === active && styles.isActive)}
            aria-label={label}
            aria-current={i === active}
            onClick={() => onSelect(i)}
          />
        ))}
      </div>
      <button type="button" className={styles.arrow} onClick={() => onMove(1)} aria-label={nextLabel}>
        <ChevronRight size={20} strokeWidth={2.2} aria-hidden="true" />
      </button>
      {autoplay && (
        <button
          type="button"
          className={cx(styles.arrow, styles.toggle)}
          onClick={autoplay.onToggle}
          aria-label={autoplay.label}
        >
          {autoplay.stopped ? (
            <Play size={13} fill="currentColor" strokeWidth={0} aria-hidden="true" />
          ) : (
            <Pause size={13} fill="currentColor" strokeWidth={0} aria-hidden="true" />
          )}
        </button>
      )}
    </div>
  )
}
