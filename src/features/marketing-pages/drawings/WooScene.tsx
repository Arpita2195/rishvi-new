import { Awning, Block, Drop, Flat, Floor, Front, type Tone } from './iso'
import { drawingStyles as styles } from '@/shared/components/ui/FlatDrawing'

/** The blocks of the shop, from the back to the front and from the ground up. */
const wall: readonly (readonly [x: number, z: number, w: number, tone: Tone])[] = [
  [2.6, 0.7, 1.8, 'violet'],
  [4.4, 0.7, 1.8, 'blueTint'],
  [6.2, 0.7, 1.8, 'violet'],
  [2.6, 1.7, 1, 'violetTint'],
  [3.6, 1.7, 2.6, 'white'],
  [6.2, 1.7, 1.8, 'blue'],
  [2.6, 2.7, 1.8, 'blue'],
  [4.4, 2.7, 1.8, 'violetTint'],
  [6.2, 2.7, 1.8, 'violet'],
]

/** A shop is put together from blocks on top of a page with text and pictures. */
export function WooScene() {
  return (
    <svg className={styles.drawing} viewBox="-250 -58 520 376" focusable="false">
      <Floor size={[9.9, 9.2]} />
      <Block at={[0.4, 0.4, 0]} size={[9.1, 8.4, 0.4]} tone="white" />
      <Flat at={[0.4, 0.4, 0.4]} w={9.1} d={0.8} className={styles.navy} />
      {[0.9, 1.35, 1.8].map(x => (
        <Flat key={x} at={[x - 0.1, 0.68, 0.4]} w={0.22} d={0.22} className={styles.dot} />
      ))}
      <Flat at={[1, 6.3, 0.4]} w={3.6} d={0.42} className={styles.navy} />
      {[7, 7.5, 8].map((y, i) => (
        <Flat key={y} at={[1, y, 0.4]} w={[3.6, 3.1, 2.3][i] ?? 3} d={0.24} className={styles.violetTint} />
      ))}
      <Flat at={[5.2, 6.3, 0.4]} w={3.7} d={2.1} className={styles.blueSoft} />
      <Flat at={[5.9, 7.2, 0.4]} w={1.2} d={1.2} className={styles.blueTint} />
      <Flat at={[7.1, 6.7, 0.4]} w={1.2} d={1.7} className={styles.violetTint} />

      <Drop at={0.02} from={-20}>
        <Block at={[2, 2, 0.4]} size={[6.6, 3.6, 0.3]} tone="floor" />
      </Drop>
      {wall.map(([x, z, w, tone], i) => (
        <Drop key={i} at={0.1 + i * 0.06} from={-46}>
          <Block at={[x, 2.4, z]} size={[w, 2, 1]} tone={tone} />
          {Array.from({ length: Math.round(w) }, (_, stud) => (
            <Block key={stud} at={[x + 0.25 + stud * 0.9, 3.2, z + 1]} size={[0.45, 0.45, 0.14]} tone={tone} />
          ))}
        </Drop>
      ))}
      <Drop at={0.66} from={-10}>
        <Front at={[4.5, 4.42, 0.7]} w={1.4} h={1.85} className={styles.navy} />
        <Front at={[4.68, 4.43, 0.85]} w={1.04} h={1.5} className={styles.glass} />
        <Front at={[2.9, 4.42, 1.05]} w={1.25} h={1.3} className={styles.glass} />
        <Front at={[6.35, 4.42, 1.05]} w={1.3} h={1.3} className={styles.glass} />
      </Drop>
      <Drop at={0.74} from={-34}>
        <Awning at={[2.4, 4.4, 2.75]} w={5.8} d={1.1} h={0.7} />
      </Drop>
      <Drop at={0.84} from={-24}>
        <Block at={[3.7, 3.4, 3.7]} size={[3.2, 0.4, 0.95]} tone="navy" />
        <Front at={[4.1, 3.8, 4.05]} w={2.4} h={0.24} className={styles.white} />
      </Drop>
    </svg>
  )
}
