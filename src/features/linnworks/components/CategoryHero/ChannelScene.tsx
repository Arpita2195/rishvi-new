import { BuildOnEnter } from './BuildOnEnter'
import styles from './RuleScene.module.css'

const channels = ['Bandcamp', 'Ecwid', 'Shopware']
const synced = ['Orders', 'Stock', 'Prices']

/** Sales channels come together in Linnworks. It is built when the page opens. */
export function ChannelScene() {
  const inward = [90, 260, 430].map(x => `M${x} 84C${x} 120 260 116 260 150`)
  const outward = [90, 260, 430].map(x => `M260 270C260 304 ${x} 300 ${x} 338`)
  return (
    <BuildOnEnter>
      <svg className={styles.scene} viewBox="0 0 520 420" focusable="false">
        {[...inward, ...outward].map((d, i) => (
          <path key={d} className={styles.link} d={d} pathLength={1} data-build="draw" data-at={i < 3 ? 0.18 : 0.55} />
        ))}
        {[...inward, ...outward].map(d => (
          <path key={d} className={styles.flow} d={d} pathLength={1} />
        ))}

        {channels.map((name, i) => {
          const x = 90 + i * 170
          return (
            <g key={name} data-build="pop" data-at={i * 0.06}>
              <rect className={styles.card} x={x - 76} y="14" width="152" height="70" rx="14" />
              <rect className={styles.violet} x={x - 30} y="28" width="60" height="9" rx="4.5" />
              <text className={styles.label} x={x} y="62">
                {name}
              </text>
            </g>
          )
        })}

        <g data-build="pop" data-at="0.35">
          <rect className={styles.code} x="110" y="150" width="300" height="120" rx="18" />
          <text className={styles.codeTitle} x="134" y="182">
            Linnworks
          </text>
          {[220, 170, 250].map((width, row) => (
            <rect
              key={width}
              className={`${styles.quiet} ${styles.pulseBar}`}
              x="134"
              y={200 + row * 20}
              width={width}
              height="9"
              rx="4.5"
              style={{ animationDelay: `${row * 320}ms` }}
              data-build="fill"
              data-at={0.45 + row * 0.06}
            />
          ))}
        </g>

        {synced.map((label, i) => {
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
