import { BuildOnEnter } from './BuildOnEnter'
import styles from './RuleScene.module.css'

const apps = [
  { label: 'Order processing', x: 14, y: 34 },
  { label: 'Inventory', x: 336, y: 34 },
  { label: 'Product listings', x: 14, y: 296 },
  { label: 'Shipping labels', x: 336, y: 296 },
]

/** Custom apps plug into Linnworks, one for each job. It is built when the page opens. */
export function AppsScene() {
  const paths = [
    'M99 124C99 180 130 210 170 210',
    'M421 124C421 180 390 210 350 210',
    'M99 296C99 240 130 210 170 210',
    'M421 296C421 240 390 210 350 210',
  ]
  return (
    <BuildOnEnter>
      <svg className={styles.scene} viewBox="0 0 520 420" focusable="false">
        {paths.map((d, i) => (
          <path key={d} className={styles.link} d={d} pathLength={1} data-build="draw" data-at={0.45 + i * 0.07} />
        ))}
        {paths.map(d => (
          <path key={d} className={styles.flow} d={d} pathLength={1} />
        ))}

        <g data-build="pop" data-at="0">
          <rect className={styles.code} x="170" y="156" width="180" height="108" rx="20" />
          <text className={styles.codeTitle} x="260" y="198" textAnchor="middle">
            Linnworks
          </text>
          <rect className={`${styles.quiet} ${styles.pulseBar}`} x="204" y="216" width="112" height="9" rx="4.5" />
          <rect className={`${styles.quiet} ${styles.pulseBar}`} x="222" y="234" width="76" height="9" rx="4.5" />
        </g>

        {apps.map(({ label, x, y }, i) => (
          <g key={label} data-build="pop" data-at={0.2 + i * 0.1}>
            <rect className={styles.card} x={x} y={y} width="170" height="90" rx="16" />
            <rect className={styles.violet} x={x + 69} y={y + 16} width="14" height="14" rx="4" />
            <rect className={styles.blue} x={x + 87} y={y + 16} width="14" height="14" rx="4" />
            <rect className={styles.pale} x={x + 69} y={y + 34} width="14" height="14" rx="4" />
            <rect
              className={`${styles.tick} ${styles.tickPulse}`}
              x={x + 87}
              y={y + 34}
              width="14"
              height="14"
              rx="4"
              style={{ animationDelay: `${i * 350}ms` }}
            />
            <text className={styles.label} x={x + 85} y={y + 72}>
              {label}
            </text>
          </g>
        ))}
      </svg>
    </BuildOnEnter>
  )
}
