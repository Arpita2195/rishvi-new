import { cx } from '@/shared/lib/cx'
import styles from './drawings.module.css'

const WIDTH = 164
const HEIGHT = 150
const LEFT = 54
const TOP = 60
const KNOB = 17

/** Where each block comes from, and the widths of the code lines on it. */
const blocks = [
  { from: '-70,-40', lines: [58, 84, 44] },
  { from: '0,-60', lines: [76, 40, 66] },
  { from: '70,-40', lines: [46, 80, 60] },
  { from: '-70,40', lines: [80, 50, 70] },
  { from: '0,60', lines: [44, 74, 52] },
  { from: '70,40', lines: [66, 86, 38] },
]

/** One block: a knob on the right and below, and a socket on the left and above, where it has a neighbour. */
function outline(col: number, row: number) {
  const x = LEFT + col * WIDTH
  const y = TOP + row * HEIGHT
  const midX = x + WIDTH / 2
  const midY = y + HEIGHT / 2
  const arc = `A${KNOB} ${KNOB} 0 0`
  return [
    `M${x} ${y}`,
    row > 0 && `H${midX - KNOB}${arc} 0 ${midX + KNOB} ${y}`,
    `H${x + WIDTH}`,
    col < 2 && `V${midY - KNOB}${arc} 1 ${x + WIDTH} ${midY + KNOB}`,
    `V${y + HEIGHT}`,
    row < 1 && `H${midX + KNOB}${arc} 1 ${midX - KNOB} ${y + HEIGHT}`,
    `H${x}`,
    col > 0 && `V${midY + KNOB}${arc} 0 ${x} ${midY - KNOB}`,
    'Z',
  ]
    .filter(Boolean)
    .join('')
}

/** Development: blocks of code that slot together into one piece. */
export function Blocks() {
  return (
    <svg className={styles.svg} viewBox="0 0 600 420" focusable="false">
      <rect className={styles.slot} x={LEFT - 14} y={TOP - 14} width={WIDTH * 3 + 28} height={HEIGHT * 2 + 28} rx="24" />
      {blocks.map(({ from, lines }, i) => {
        const col = i % 3
        const row = Math.floor(i / 3)
        const strong = i % 2 === 0
        return (
          <g key={from} data-build="slide" data-from={from}>
            <path className={cx(styles.block, strong && styles[`strong${col + row}`])} d={outline(col, row)} />
            {lines.map((width, line) => (
              <rect
                key={line}
                className={strong ? styles.codeLight : styles.code}
                x={LEFT + col * WIDTH + 34 + (line === 1 ? 12 : 0)}
                y={TOP + row * HEIGHT + 45 + line * 25}
                width={width}
                height="9"
                rx="4.5"
              />
            ))}
          </g>
        )
      })}
    </svg>
  )
}
