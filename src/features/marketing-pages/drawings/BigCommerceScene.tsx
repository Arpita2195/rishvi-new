import { Awning, Block, Drop, Floor, Front, Side, TickMark, toPath } from './iso'
import { drawingStyles as styles } from '@/shared/components/ui/FlatDrawing'

const FLOORS = 4
const X = 2.2
const Y = 1.6

/** A shop grows floor by floor, and the line beside it climbs with it. */
export function BigCommerceScene() {
  return (
    <svg className={styles.drawing} viewBox="-270 -250 530 550" focusable="false">
      <Floor size={[10, 9.4]} />
      <Block at={[X - 0.4, Y - 0.4, 0]} size={[6.2, 5, 0.3]} tone="violetTint" />
      <Block at={[X, Y, 0.3]} size={[5.4, 4.2, 2]} tone="white" />
      <Front at={[X + 0.3, Y + 4.2, 0.6]} w={1.5} h={1.1} className={styles.glass} />
      <Front at={[X + 2.1, Y + 4.2, 0.3]} w={1.2} h={1.5} className={styles.navy} />
      <Front at={[X + 3.6, Y + 4.2, 0.6]} w={1.5} h={1.1} className={styles.glass} />
      <Side at={[X + 5.4, Y + 0.5, 0.7]} d={3.2} h={1} className={styles.glass} />
      <Awning at={[X - 0.1, Y + 4.2, 1.9]} w={5.6} d={1} h={0.5} />

      {Array.from({ length: FLOORS }, (_, i) => {
        const z = 2.3 + i * 1.55
        const blue = i % 2 === 0
        return (
          <Drop key={i} at={0.1 + i * 0.18} from={-44}>
            <Block at={[X, Y, z]} size={[5.4, 4.2, 0.25]} tone={blue ? 'blue' : 'violet'} />
            <Block at={[X + 0.12, Y + 0.12, z + 0.25]} size={[5.16, 3.96, 1.3]} tone="white" />
            {[0.4, 1.65, 2.9, 4.15].map(x => (
              <Front key={x} at={[X + x, Y + 4.08, z + 0.55]} w={0.9} h={0.72} className={x === 1.65 ? styles.violetTint : styles.glass} />
            ))}
            {[0.4, 1.6, 2.8].map(y => (
              <Side key={y} at={[X + 5.28, Y + y, z + 0.55]} d={0.85} h={0.72} className={y === 1.6 ? styles.blueTint : styles.glass} />
            ))}
          </Drop>
        )
      })}
      <Drop at={0.82} from={-26}>
        <Block at={[X, Y, 8.5]} size={[5.4, 4.2, 0.25]} tone="navy" />
        <Block at={[X + 1, Y + 3.4, 8.75]} size={[3.4, 0.3, 1]} tone="violet" />
        <Front at={[X + 1.5, Y + 3.7, 9.12]} w={2.4} h={0.26} className={styles.white} />
      </Drop>

      {[1, 1.7, 2.5, 3.4].map((h, i) => (
        <g key={h} data-build="grow" data-at={0.12 + i * 0.18} data-span="0.18">
          <Block at={[8.7, 7.9 - i * 1.9, 0]} size={[0.9, 0.9, h]} tone={i % 2 ? 'violet' : 'blue'} />
        </g>
      ))}
      <path
        className={styles.line}
        d={toPath([[9.15, 8.4, 2], [9.15, 6.5, 2.7], [9.15, 4.6, 3.5], [9.15, 2.7, 4.5]])}
        pathLength={1}
        data-build="draw"
        data-at="0.2"
        data-span="0.6"
      />
      <TickMark at={0.86} spot={[9.15, 2.7, 4.7]} />
    </svg>
  )
}
