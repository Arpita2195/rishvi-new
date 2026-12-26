import { ChartColumn, Package, ShoppingCart, Truck } from 'lucide-react'
import type { CSSProperties } from 'react'
import { cx } from '@/shared/lib/cx'
import styles from './EditorScene.module.css'

type Colour = 'violet' | 'blue' | 'pale' | 'quiet'

/** The code in the editor: how far a line is indented, and the width and colour of its words. */
const code: { indent: number; words: [number, Colour][] }[] = [
  { indent: 0, words: [[46, 'violet'], [70, 'pale'], [22, 'quiet']] },
  { indent: 1, words: [[34, 'blue'], [88, 'pale']] },
  { indent: 1, words: [[56, 'pale'], [30, 'violet'], [52, 'quiet']] },
  { indent: 2, words: [[64, 'blue'], [40, 'pale']] },
  { indent: 2, words: [[38, 'violet'], [84, 'quiet']] },
  { indent: 1, words: [[26, 'quiet']] },
  { indent: 0, words: [[52, 'violet'], [44, 'blue'], [60, 'pale']] },
  { indent: 1, words: [[90, 'pale'], [36, 'quiet']] },
  { indent: 1, words: [[42, 'blue'], [66, 'violet']] },
  { indent: 0, words: [[24, 'quiet']] },
]

/** What the code connects to: orders, stock, shipping and reports. */
const tiles = [
  { icon: ShoppingCart, y: 66, line: 'M424 168H452Q466 168 466 154V80Q466 66 480 66H512' },
  { icon: Package, y: 176, line: 'M424 206H452Q466 206 466 192V190Q466 176 480 176H512' },
  { icon: Truck, y: 286, line: 'M424 256H452Q466 256 466 270V272Q466 286 480 286H512' },
  { icon: ChartColumn, y: 396, line: 'M424 294H452Q466 294 466 308V382Q466 396 480 396H512' },
]

const step = (n: number) => ({ '--n': n }) as CSSProperties

/** A code editor that is linked to the parts of a shop. It is written once, when the page opens. */
export function EditorScene() {
  return (
    <svg className={styles.scene} viewBox="0 0 600 462" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="editor-line" gradientUnits="userSpaceOnUse" x1="424" y1="0" x2="512" y2="0">
          <stop className={styles.from} />
          <stop className={styles.to} offset="1" />
        </linearGradient>
      </defs>

      {tiles.map(({ line }, i) => (
        <path key={line} className={styles.link} style={step(i)} d={line} pathLength={1} stroke="url(#editor-line)" />
      ))}

      <g className={styles.window}>
        <rect className={styles.body} x="8" y="26" width="416" height="410" rx="20" />
        <path className={styles.bar} d="M8 46A20 20 0 0 1 28 26H404A20 20 0 0 1 424 46V72H8Z" />
        {[34, 54, 74].map(x => (
          <circle key={x} className={styles.dot} cx={x} cy="49" r="5" />
        ))}
        <rect className={styles.tab} x="112" y="38" width="112" height="34" rx="9" />
        <rect className={styles.tabText} x="130" y="51" width="58" height="7" rx="3.5" />
        <path className={styles.side} d="M8 72H92V436H28A20 20 0 0 1 8 416Z" />
        {[44, 30, 38, 50, 34, 42].map((width, i) => (
          <rect
            key={i}
            className={cx(styles.file, i === 1 && styles.fileOpen)}
            x={i > 0 && i < 4 ? 36 : 26}
            y={98 + i * 27}
            width={i > 0 && i < 4 ? width - 4 : width}
            height="7"
            rx="3.5"
          />
        ))}
      </g>

      {code.map(({ indent, words }, line) => {
        const y = 102 + line * 32
        let x = 116 + indent * 24
        return (
          <g key={line}>
            {words.map(([width, colour], word) => {
              const left = x
              x += width + 10
              return (
                <rect
                  key={word}
                  className={cx(styles.word, styles[colour])}
                  style={step(line * 3 + word)}
                  x={left}
                  y={y}
                  width={width}
                  height="10"
                  rx="5"
                />
              )
            })}
          </g>
        )
      })}
      <rect className={styles.caret} x="152" y="385" width="3" height="20" rx="1.5" />

      {tiles.map(({ icon: Icon, y }, i) => (
        <g key={y} className={styles.tile} style={step(i)}>
          <rect className={styles.card} x="512" y={y - 36} width="72" height="72" rx="20" />
          <Icon className={styles.icon} x={533} y={y - 15} size={30} strokeWidth={1.6} />
        </g>
      ))}
    </svg>
  )
}
