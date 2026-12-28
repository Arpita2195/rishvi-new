import { Awning, Block, Drop, Floor, Front, Phone, Screen, TickMark } from './iso'
import { drawingStyles as styles } from '@/shared/components/ui/FlatDrawing'

/** A shop front grows out of a browser window, with the checkout on the phone in front. */
export function ShopifyScene() {
  return (
    <svg className={styles.drawing} viewBox="-240 -170 505 455" focusable="false">
      <Floor size={[10, 8.4]} />
      <Screen at={[0.8, 1.6, 0]} w={8.4} h={6.6} />
      <Front at={[1.8, 1.8, 6.14]} w={5} h={0.26} className={styles.violetSoft} />

      <Front at={[1.4, 1.8, 0.14]} w={7.2} h={5} className={styles.violetSoft} />
      <Drop at={0.06} from={-20}>
        <Block at={[1.4, 1.8, 0]} size={[7.2, 1.1, 0.7]} tone="violetTint" />
      </Drop>

      <g data-build="grow" data-at="0.18" data-span="0.2">
        <Front at={[1.7, 1.82, 0.9]} w={2.3} h={2.6} className={styles.glass} />
        <Front at={[6, 1.82, 0.9]} w={2.3} h={2.6} className={styles.glass} />
        <Block at={[4.3, 1.8, 0]} size={[1.4, 1.12, 3.5]} tone="navy" />
        <Front at={[4.5, 2.93, 0.5]} w={1} h={2.7} className={styles.blueTint} />
      </g>
      {[
        [1.9, 'blue', 0.9],
        [2.9, 'violet', 1.3],
        [6.2, 'violet', 1.2],
        [7.2, 'blue', 0.8],
      ].map(([x, tone, h], i) => (
        <Drop key={i} at={0.34 + i * 0.06} from={-24}>
          <Block at={[x as number, 2, 0.7]} size={[0.75, 0.6, h as number]} tone={tone as 'blue' | 'violet'} />
        </Drop>
      ))}

      <Drop at={0.56} from={-34}>
        <Awning at={[1.2, 1.8, 3.9]} w={7.6} d={1.7} h={0.9} />
      </Drop>
      <Drop at={0.66} from={-24}>
        <Block at={[3.2, 1.8, 5.05]} size={[3.6, 0.3, 0.85]} tone="blue" />
        <Front at={[3.7, 2.1, 5.36]} w={2.6} h={0.24} className={styles.white} />
      </Drop>

      <Drop at={0.76} from={-30}>
        <Phone at={[8, 4.7, 0]} w={1.9} h={3.5} />
        <Front at={[8.2, 4.9, 2.4]} w={1.5} h={0.7} className={styles.blueTint} />
        <Front at={[8.2, 4.9, 1.95]} w={1.2} h={0.18} className={styles.violetTint} />
        <Front at={[8.2, 4.9, 1.55]} w={0.9} h={0.18} className={styles.violetTint} />
        <Front at={[8.2, 4.9, 0.55]} w={1.5} h={0.5} className={styles.violet} />
      </Drop>
      <Drop at={0.7} from={-24}>
        <Block at={[1.2, 5.6, 0]} size={[1.7, 1.5, 1.1]} tone="violetTint" />
        <Front at={[1.9, 7.1, 0]} w={0.3} h={1.1} className={styles.white} />
        <Block at={[1.5, 5.8, 1.1]} size={[1.1, 1, 0.8]} tone="blueTint" />
      </Drop>
      <TickMark at={0.88} spot={[9.8, 4.9, 3.5]} />
    </svg>
  )
}
