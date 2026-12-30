import type { LucideIcon } from 'lucide-react'
import styles from './City.module.css'

const SIZE = 104
const LAYERS = [9, 8, 7, 6, 5, 4, 3, 2, 1]
/** Stands a flat shape up in the city, facing down to the left. */
const stand = (depth: number) => `matrix(0.866 0.5 0 1 ${(depth * 1.73).toFixed(2)} ${-depth})`

/** The symbol of a service: a thick tile that stands on the roof. */
export function Symbol({ icon: Icon }: { icon: LucideIcon }) {
  const tile = { width: SIZE, height: SIZE, rx: 24 }
  return (
    <svg className={styles.symbol} viewBox="-1 -10 108 168" aria-hidden="true" focusable="false">
      {LAYERS.map(depth => (
        <rect key={depth} className={styles.edge} transform={stand(depth)} {...tile} />
      ))}
      <g transform={stand(0)}>
        <rect className={styles.face} {...tile} />
        <Icon x={16} y={16} width={72} height={72} color="#fff" strokeWidth={1.9} />
      </g>
    </svg>
  )
}
