import { drawingStyles as styles } from '@/shared/components/ui/FlatDrawing'
import { Block, Drop, Flat, Floor, Front, Phone, Screen, TickMark, toPath } from './iso'

/** The lines of code: how far from the left, how long and in which colour. */
const code = [
  [0, 1.5, 'violetTint'],
  [0.5, 2.6, 'blueTint'],
  [0.5, 1.9, 'white'],
  [1, 2.3, 'violetTint'],
  [1, 1.4, 'blueTint'],
  [0.5, 1, 'white'],
  [0, 1.2, 'violetTint'],
] as const

/** Code turns into blocks, and the blocks into software for a computer, a tablet and a phone. */
export function CodeToAppScene() {
  return (
    <svg className={styles.drawing} viewBox="-226 -154 532 478" focusable="false">
      <Floor size={[11.5, 8.3]} />
      {/* The code */}
      <Block at={[0.9, 0.8, 0]} size={[6.8, 0.3, 5.6]} tone="navy" />
      {[1.15, 1.45, 1.75].map(x => (
        <Front key={x} at={[x, 1.1, 5.18]} w={0.17} h={0.17} className={styles.dot} />
      ))}
      {code.map(([x, w, colour], i) => (
        <g key={i} data-build="pop" data-at={i * 0.05} data-span="0.12">
          <Front at={[1.3, 1.1, 4.5 - i * 0.62]} w={0.22} h={0.24} className={styles.violet} />
          <Front at={[1.8 + x, 1.1, 4.5 - i * 0.62]} w={w} h={0.24} className={styles[colour]} />
        </g>
      ))}

      {/* The way of the blocks */}
      <Flat at={[1.2, 2.5, 0.01]} w={9.9} d={1.7} className={styles.violetTint} />
      <Flat at={[1.35, 2.65, 0.02]} w={9.6} d={1.4} className={styles.white} />
      <path className={styles.line} d={toPath([[1.6, 3.35, 0.03], [10.8, 3.35, 0.03]])} pathLength={1} data-build="draw" data-at="0.15" data-span="0.4" />
      {(['violet', 'blue', 'violet'] as const).map((tone, i) => (
        <g key={i} data-build="move" data-x={-70} data-y={-40} data-at={0.15 + i * 0.1} data-span="0.35">
          <Block at={[2.1 + i * 3.1, 2.8, 0.03]} size={[1.1, 1.1, 1]} tone={tone} />
          <Flat at={[2.35 + i * 3.1, 3.05, 1.03]} w={0.6} d={0.6} className={i === 1 ? styles.blueSoft : styles.violetSoft} />
        </g>
      ))}

      {/* The software */}
      <Drop at={0.35} from={-40}>
        <Block at={[1.7, 5.7, 0]} size={[2, 1.3, 0.16]} tone="blueTint" />
        <Screen at={[0.4, 6.1, 0.5]} w={5} h={3.5} />
        <Front at={[0.74, 6.3, 2.62]} w={4.32} h={0.7} className={styles.violet} />
        <Front at={[1, 6.3, 2.88]} w={1.5} h={0.2} className={styles.white} />
        {[0, 1, 2].map(i => (
          <Front key={i} at={[0.74 + i * 1.48, 6.3, 1.42]} w={1.36} h={0.98} className={i === 1 ? styles.blueTint : styles.violetTint} />
        ))}
        <Front at={[0.74, 6.3, 0.94]} w={2.8} h={0.24} className={styles.violetSoft} />
      </Drop>
      <Drop at={0.5} from={-40}>
        <Screen at={[6, 6.5, 0]} w={2.7} h={3.4} bar={false} />
        <Front at={[6.26, 6.7, 2.5]} w={2.18} h={0.6} className={styles.blue} />
        <Front at={[6.26, 6.7, 1.4]} w={1} h={0.9} className={styles.violetTint} />
        <Front at={[7.44, 6.7, 1.4]} w={1} h={0.9} className={styles.blueTint} />
        <Front at={[6.26, 6.7, 0.94]} w={1.6} h={0.22} className={styles.violetSoft} />
        <Front at={[6.26, 6.7, 0.36]} w={2.18} h={0.36} className={styles.violet} />
      </Drop>
      <Drop at={0.62} from={-40}>
        <Phone at={[9.3, 6.9, 0]} w={1.6} h={2.9} />
        <Front at={[9.53, 7.1, 2.1]} w={1.14} h={0.5} className={styles.violet} />
        <Front at={[9.53, 7.1, 1.05]} w={1.14} h={0.85} className={styles.blueTint} />
        <Front at={[9.53, 7.1, 0.4]} w={1.14} h={0.38} className={styles.blue} />
      </Drop>
      <TickMark at={0.72} spot={[5.4, 6.1, 4]} />
      <TickMark at={0.78} spot={[8.7, 6.5, 3.4]} />
      <TickMark at={0.84} spot={[10.9, 6.9, 2.9]} />
    </svg>
  )
}
