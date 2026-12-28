import { Block, Drop, Flat, Front, Phone, TickMark, toPath } from './iso'
import { drawingStyles as styles } from '@/shared/components/ui/FlatDrawing'

const W = 8
const D = 6
const levels = { code: 0, layout: 3, page: 5.9 } as const

const code = [
  [4.6, 2.8, styles.blueTint],
  [5.2, 2.2, styles.violetTint],
  [4.6, 2.6, styles.white],
  [3.8, 3.4, styles.violetTint],
  [2.4, 4.6, styles.blueTint],
  [0.6, 5.8, styles.violetTint],
] as const

/** Three layers of one website: the code, the layout and the finished page, with the phone beside it. */
export function WebsiteScene() {
  const corners = [[0, D], [W, D], [W, 0]] as const
  return (
    <svg className={styles.drawing} viewBox="-190 -208 440 440" focusable="false">
      <g transform="translate(0 18)">
        <Flat at={[0, 0, 0]} w={W} d={D} className={styles.shadow} />
      </g>

      <Block at={[0, 0, 0]} size={[W, D, 0.3]} tone="navy" />
      {code.map(([x, w, colour], i) => (
        <g key={i} data-build="pop" data-at={0.04 + i * 0.04} data-span="0.1">
          <Flat at={[x, 0.7 + i * 0.82, 0.3]} w={w} d={0.32} className={colour} />
        </g>
      ))}

      {corners.map(([x, y], i) => (
        <path key={i} className={styles.lineSoft} d={toPath([[x, y, 0.3], [x, y, levels.page]])} pathLength={1} data-build="draw" data-at="0.2" data-span="0.35" />
      ))}

      <Drop at={0.28} from={-50}>
        <Block at={[0, 0, levels.layout]} size={[W, D, 0.22]} tone="violetTint" />
        <Flat at={[0.5, 0.5, 3.22]} w={7} d={0.7} className={styles.outlineFill} />
        <Flat at={[0.5, 1.6, 3.22]} w={3.8} d={2.2} className={styles.outlineFill} />
        <Flat at={[4.7, 1.6, 3.22]} w={2.8} d={2.2} className={styles.outlineFill} />
        {[0.5, 2.95, 5.4].map(x => (
          <Flat key={x} at={[x, 4.2, 3.22]} w={2.1} d={1.3} className={styles.outlineFill} />
        ))}
      </Drop>

      <Drop at={0.52} from={-60}>
        <Block at={[0, 0, levels.page]} size={[W, D, 0.3]} tone="white" />
        <Flat at={[0, 0, 6.2]} w={W} d={0.85} className={styles.navy} />
        <Flat at={[0.4, 0.28, 6.2]} w={1.1} d={0.3} className={styles.white} />
        {[4.6, 5.6, 6.6].map(x => (
          <Flat key={x} at={[x, 0.34, 6.2]} w={0.7} d={0.18} className={styles.violetTint} />
        ))}
        <Flat at={[0.5, 1.3, 6.2]} w={3.3} d={0.42} className={styles.navy} />
        <Flat at={[0.5, 1.95, 6.2]} w={2.7} d={0.22} className={styles.violetTint} />
        <Flat at={[0.5, 2.35, 6.2]} w={3} d={0.22} className={styles.violetTint} />
        <Flat at={[0.5, 2.95, 6.2]} w={1.5} d={0.6} className={styles.violet} />
        <Flat at={[4.4, 1.3, 6.2]} w={3.1} d={2.3} className={styles.blueTint} />
        <Flat at={[4.9, 2.2, 6.2]} w={1.2} d={1.4} className={styles.blue} />
        <Flat at={[6.1, 1.8, 6.2]} w={1} d={1.8} className={styles.violet} />
        {[styles.violetSoft, styles.blueSoft, styles.violetSoft].map((colour, i) => (
          <Flat key={i} at={[0.5 + i * 2.45, 4.1, 6.2]} w={2.1} d={1.4} className={colour} />
        ))}
      </Drop>

      <Drop at={0.74} from={-30}>
        <Phone at={[8.8, 3.6, 0]} w={2} h={3.7} />
        <Front at={[9, 3.8, 3]} w={1.6} h={0.4} className={styles.navy} />
        <Front at={[9.1, 3.8, 1.9]} w={1.4} h={0.9} className={styles.blueTint} />
        <Front at={[9.1, 3.8, 1.45]} w={1.1} h={0.18} className={styles.violetTint} />
        <Front at={[9.1, 3.8, 1.1]} w={1.3} h={0.18} className={styles.violetTint} />
        <Front at={[9.1, 3.8, 0.4]} w={1.4} h={0.42} className={styles.violet} />
      </Drop>
      <TickMark at={0.88} spot={[7.8, 0.2, 6.3]} />
    </svg>
  )
}
