import { BuildOnEnter } from './BuildOnEnter'
import styles from './RuleScene.module.css'

const results = ['Date changed', 'Order split', 'SKU renamed']
const rows = [0, 1, 2]

/** A button on the Linnworks screen does the work at once. It is built when the page opens. */
export function ScreenScene() {
  const paths = ['M376 78V112H260V150', ...[90, 260, 430].map(x => `M260 282C260 314 ${x} 302 ${x} 338`)]
  return (
    <BuildOnEnter>
      <svg className={styles.scene} viewBox="0 0 520 420" focusable="false">
        {paths.map((d, i) => (
          <path key={d} className={styles.link} d={d} pathLength={1} data-build="draw" data-at={i ? 0.55 + i * 0.05 : 0.2} />
        ))}
        {paths.map(d => (
          <path key={d} className={styles.flow} d={d} pathLength={1} />
        ))}

        <g data-build="pop" data-at="0">
          <rect className={styles.card} x="70" y="14" width="380" height="64" rx="16" />
          <text className={styles.title} x="94" y="52">
            Open Orders
          </text>
          <rect className={`${styles.tick} ${styles.pulseBar}`} x="322" y="30" width="108" height="32" rx="9" />
          <rect className={styles.pale} x="342" y="42" width="68" height="8" rx="4" />
        </g>

        <g data-build="pop" data-at="0.3">
          <rect className={styles.code} x="90" y="150" width="340" height="132" rx="18" />
          {rows.map(row => (
            <g key={row}>
              <circle className={styles.violet} cx="120" cy={184 + row * 32} r="7" />
              <rect
                className={`${styles.quiet} ${styles.pulseBar}`}
                x="140"
                y={179 + row * 32}
                width={250 - row * 46}
                height="10"
                rx="5"
                style={{ animationDelay: `${row * 320}ms` }}
                data-build="fill"
                data-at={0.4 + row * 0.07}
              />
            </g>
          ))}
        </g>

        {results.map((label, i) => {
          const x = 90 + i * 170
          return (
            <g key={label} data-build="pop" data-at={0.72 + i * 0.07}>
              <rect className={styles.card} x={x - 76} y="338" width="152" height="70" rx="14" />
              <circle
                className={`${styles.tick} ${styles.tickPulse}`}
                cx={x}
                cy="360"
                r="11"
                style={{ animationDelay: `${i * 350}ms` }}
              />
              <path className={styles.mark} d={`M${x - 5} 360l3.5 3.5 6.5-7`} />
              <text className={styles.label} x={x} y="393">
                {label}
              </text>
            </g>
          )
        })}
      </svg>
    </BuildOnEnter>
  )
}
