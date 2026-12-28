import { BuildOnEnter } from './BuildOnEnter'
import styles from './RuleScene.module.css'

const rows = [0, 1, 2, 3]
const columns = [
  { x: 96, width: 76 },
  { x: 196, width: 128 },
  { x: 348, width: 72 },
]

/** A query becomes a report, which is downloaded. It is built when the page opens. */
export function QueryScene() {
  return (
    <BuildOnEnter>
      <svg className={styles.scene} viewBox="0 0 520 420" focusable="false">
        <path className={styles.link} d="M260 94V126" pathLength={1} data-build="draw" data-at="0.2" />
        <path className={styles.link} d="M260 320V350" pathLength={1} data-build="draw" data-at="0.75" />
        {['M260 94V126', 'M260 320V350'].map(d => (
          <path key={d} className={styles.flow} d={d} pathLength={1} />
        ))}

        <path className={styles.flow} d="M260 94V126" pathLength={1} />
        <path className={styles.flow} d="M260 320V350" pathLength={1} />

        <g data-build="pop" data-at="0">
          <rect className={styles.code} x="130" y="14" width="260" height="80" rx="18" />
          <text className={styles.codeTitle} x="152" y="44">
            Query type
          </text>
          <rect className={styles.violet} x="152" y="60" width="150" height="9" rx="4.5" data-build="fill" data-at="0.15" />
          <rect className={styles.blue} x="312" y="60" width="54" height="9" rx="4.5" data-build="fill" data-at="0.2" />
        </g>

        <g data-build="pop" data-at="0.3">
          <rect className={styles.card} x="72" y="126" width="376" height="194" rx="18" />
          {columns.map(({ x, width }) => (
            <rect key={x} className={styles.tick} x={x} y="150" width={width} height="12" rx="6" />
          ))}
          {rows.map(row =>
            columns.map(({ x, width }, column) => (
              <rect
                key={`${x}-${row}`}
                className={`${styles.line} ${styles.scanRow}`}
                x={x}
                y={184 + row * 32}
                width={width - ((row + column) % 3) * 14}
                height="10"
                rx="5"
                style={{ animationDelay: `${row * 360 + column * 80}ms` }}
                data-build="fill"
                data-at={0.45 + row * 0.07 + column * 0.02}
              />
            )),
          )}
        </g>

        <g data-build="pop" data-at="0.85">
          <rect className={styles.card} x="170" y="350" width="180" height="56" rx="14" />
          <circle className={styles.tick} cx="202" cy="378" r="13" />
          <path className={`${styles.mark} ${styles.bob}`} d="M202 371v13M196 379l6 6 6-6" />
          <text className={styles.label} x="280" y="383">
            CSV file
          </text>
        </g>
      </svg>
    </BuildOnEnter>
  )
}
