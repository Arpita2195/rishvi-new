import { BuildOnEnter } from './BuildOnEnter'
import styles from './RuleScene.module.css'

const services = ['Label printed', 'Tracking added', 'Order synced']
const bars = [6, 3, 9, 4, 4, 8, 3, 6, 10, 3, 5, 7]

/** An order goes to the courier and the label and tracking come back. It is built when the page opens. */
export function ShippingScene() {
  const paths = ['M260 100V142', ...[90, 260, 430].map(x => `M260 282C260 314 ${x} 302 ${x} 338`)]
  return (
    <BuildOnEnter>
      <svg className={styles.scene} viewBox="0 0 520 420" focusable="false">
        {paths.map((d, i) => (
          <path key={d} className={styles.link} d={d} pathLength={1} data-build="draw" data-at={i ? 0.55 + i * 0.05 : 0.16} />
        ))}
        {paths.map(d => (
          <path key={d} className={styles.flow} d={d} pathLength={1} />
        ))}

        <g data-build="pop" data-at="0">
          <rect className={styles.code} x="120" y="14" width="280" height="86" rx="18" />
          <text className={styles.codeTitle} x="142" y="44">
            Linnworks order
          </text>
          <rect
            className={`${styles.violet} ${styles.pulseBar}`}
            x="142"
            y="60"
            width="160"
            height="9"
            rx="4.5"
            data-build="fill"
            data-at="0.12"
          />
          <rect
            className={`${styles.blue} ${styles.pulseBar}`}
            x="142"
            y="78"
            width="104"
            height="9"
            rx="4.5"
            style={{ animationDelay: '320ms' }}
            data-build="fill"
            data-at="0.18"
          />
        </g>

        <g data-build="pop" data-at="0.3">
          <rect className={styles.card} x="130" y="142" width="260" height="140" rx="18" />
          <text className={styles.title} x="152" y="174">
            Shipping label
          </text>
          <rect className={styles.line} x="152" y="188" width="170" height="9" rx="4.5" data-build="fill" data-at="0.4" />
          <rect className={styles.line} x="152" y="206" width="120" height="9" rx="4.5" data-build="fill" data-at="0.45" />
          {bars.map((width, i) => (
            <rect
              key={i}
              className={styles.tick}
              x={152 + bars.slice(0, i).reduce((sum, bar) => sum + bar + 9, 0)}
              y="232"
              width={width}
              height="32"
            />
          ))}
        </g>

        {services.map((label, i) => {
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
