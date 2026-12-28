import { BuildOnEnter } from './BuildOnEnter'
import styles from './RuleScene.module.css'

const services = [
  { label: 'Macros', x: 6, y: 24 },
  { label: 'Custom Scripts', x: 6, y: 177 },
  { label: 'Shipping', x: 6, y: 330 },
  { label: 'Automation', x: 364, y: 24 },
  { label: 'Channels', x: 364, y: 177 },
  { label: 'Apps', x: 364, y: 330 },
]

/** Linnworks in the middle, with each service joined to it. It is built when the page opens. */
export function HubScene() {
  const paths = [
    'M156 57C208 57 190 180 230 188',
    'M156 210H190',
    'M156 363C208 363 190 240 230 232',
    'M364 57C312 57 330 180 290 188',
    'M364 210H330',
    'M364 363C312 363 330 240 290 232',
  ]
  return (
    <BuildOnEnter>
      <svg className={styles.scene} viewBox="0 0 520 420" focusable="false">
        {paths.map((d, i) => (
          <path key={d} className={styles.link} d={d} pathLength={1} data-build="draw" data-at={0.5 + i * 0.06} />
        ))}
        {paths.map(d => (
          <path key={d} className={styles.flow} d={d} pathLength={1} />
        ))}

        <g data-build="pop" data-at="0">
          <rect className={styles.code} x="190" y="160" width="140" height="100" rx="20" />
          <text className={styles.codeTitle} x="260" y="200" textAnchor="middle">
            Linnworks
          </text>
          <rect className={`${styles.quiet} ${styles.pulseBar}`} x="218" y="216" width="84" height="8" rx="4" />
          <rect className={`${styles.quiet} ${styles.pulseBar}`} x="232" y="232" width="56" height="8" rx="4" />
        </g>

        {services.map(({ label, x, y }, i) => (
          <g key={label} data-build="pop" data-at={0.2 + i * 0.08}>
            <rect className={styles.card} x={x} y={y} width="150" height="66" rx="14" />
            <circle
              className={`${styles.tick} ${styles.tickPulse}`}
              cx={x + 75}
              cy={y + 22}
              r="9"
              style={{ animationDelay: `${i * 300}ms` }}
            />
            <path className={styles.mark} d={`M${x + 71} ${y + 22}l3 3 5.5-6`} />
            <text className={styles.label} x={x + 75} y={y + 51}>
              {label}
            </text>
          </g>
        ))}
      </svg>
    </BuildOnEnter>
  )
}
