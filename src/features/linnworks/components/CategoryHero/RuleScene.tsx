import { BuildOnEnter } from './BuildOnEnter'
import styles from './RuleScene.module.css'

const results = ['Order updated', 'Label printed', 'Note saved']

/** An order goes into a macro and comes out finished. It is built when the page opens. */
export function RuleScene() {
  return (
    <BuildOnEnter>
      <svg className={styles.scene} viewBox="0 0 520 420" focusable="false">
        <path className={styles.link} d="M260 104V150" pathLength={1} data-build="draw" data-at="0.16" />
        {[90, 260, 430].map((x, i) => (
          <path
            key={x}
            className={styles.link}
            d={`M260 268C260 304 ${x} 292 ${x} 334`}
            pathLength={1}
            data-build="draw"
            data-at={0.55 + i * 0.07}
          />
        ))}
        {['M260 104V150', ...[90, 260, 430].map(x => `M260 268C260 304 ${x} 292 ${x} 334`)].map(d => (
          <path key={d} className={styles.flow} d={d} pathLength={1} />
        ))}

        <g data-build="pop" data-at="0">
          <rect className={styles.card} x="150" y="14" width="220" height="90" rx="16" />
          <text className={styles.title} x="170" y="46">
            Open order
          </text>
          <rect className={styles.line} x="170" y="60" width="150" height="9" rx="4.5" />
          <rect className={styles.line} x="170" y="78" width="104" height="9" rx="4.5" />
        </g>

        <g data-build="pop" data-at="0.3">
          <rect className={styles.code} x="100" y="150" width="320" height="118" rx="18" />
          <text className={styles.codeTitle} x="122" y="180">
            Macro (C#)
          </text>
          {[
            { y: 196, x: 122, width: 130, tone: styles.violet },
            { y: 196, x: 262, width: 84, tone: styles.pale },
            { y: 216, x: 142, width: 96, tone: styles.blue },
            { y: 216, x: 248, width: 142, tone: styles.quiet },
            { y: 236, x: 142, width: 180, tone: styles.pale },
          ].map(({ x, y, width, tone }) => (
            <rect
              key={`${x}-${y}`}
              className={`${tone} ${styles.pulseBar}`}
              x={x}
              y={y}
              width={width}
              height="9"
              rx="4.5"
              style={{ animationDelay: `${(y - 196) * 18}ms` }}
              data-build="fill"
              data-at={0.38 + (y - 196) / 400}
            />
          ))}
        </g>

        {results.map((label, i) => {
          const x = 90 + i * 170
          return (
            <g key={label} data-build="pop" data-at={0.72 + i * 0.07}>
              <rect className={styles.card} x={x - 76} y="334" width="152" height="70" rx="14" />
              <circle
                className={`${styles.tick} ${styles.tickPulse}`}
                cx={x}
                cy="356"
                r="11"
                style={{ animationDelay: `${i * 350}ms` }}
              />
              <path className={styles.mark} d={`M${x - 5} 356l3.5 3.5 6.5-7`} />
              <text className={styles.label} x={x} y="389">
                {label}
              </text>
            </g>
          )
        })}
      </svg>
    </BuildOnEnter>
  )
}
