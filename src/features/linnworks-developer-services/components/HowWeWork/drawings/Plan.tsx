import styles from './drawings.module.css'

/** The tasks of the plan: the width of the name, then where its bar starts and ends. */
const tasks = [
  { name: 104, from: 192, to: 318 },
  { name: 82, from: 270, to: 386 },
  { name: 116, from: 338, to: 470 },
  { name: 70, from: 432, to: 524 },
]

const rowY = (row: number) => 98 + row * 62

/** Proposal: a project plan. Its bars grow along the timeline up to the finish. */
export function Plan() {
  return (
    <svg className={styles.svg} viewBox="0 0 600 420" focusable="false">
      <defs>
        <linearGradient id="plan-bar" gradientUnits="userSpaceOnUse" x1="192" y1="0" x2="548" y2="0">
          <stop className={styles.from} />
          <stop className={styles.to} offset="1" />
        </linearGradient>
      </defs>

      {[192, 263, 334, 405, 476, 547].map(x => (
        <g key={x}>
          <rect className={styles.quiet} x={x - 14} y="34" width="28" height="7" rx="3.5" />
          <path className={styles.rule} d={`M${x} 58V386`} />
        </g>
      ))}

      {tasks.map(({ name, from, to }, row) => (
        <g key={from}>
          <rect className={styles.quiet} x="30" y={rowY(row) - 5} width={name} height="10" rx="5" />
          {row > 0 && (
            <path
              className={styles.link}
              data-build="draw"
              d={`M${from + 18} ${rowY(row - 1) + 17}V${rowY(row) - 17}`}
              pathLength={1}
            />
          )}
          <rect
            data-build="growX"
            fill="url(#plan-bar)"
            x={from}
            y={rowY(row) - 17}
            width={to - from}
            height="34"
            rx="11"
          />
        </g>
      ))}

      <rect className={styles.quiet} x="30" y={rowY(4) - 5} width="92" height="10" rx="5" />
      <path className={styles.link} data-build="draw" d={`M507 ${rowY(3) + 17}V${rowY(4)}H526`} pathLength={1} />
      <g data-build="pop">
        <path className={styles.finish} d={`M547 ${rowY(4) - 21}L568 ${rowY(4)}L547 ${rowY(4) + 21}L526 ${rowY(4)}Z`} />
        <path className={styles.tick} d={`M539 ${rowY(4)}L545 ${rowY(4) + 6}L556 ${rowY(4) - 6}`} />
      </g>
    </svg>
  )
}
