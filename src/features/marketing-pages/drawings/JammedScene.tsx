import { Boxes, FileSpreadsheet, Hourglass, Repeat, Store, TrendingUp, Truck, type LucideIcon } from 'lucide-react'
import { drawingStyles as styles, Canvas, Tile, Warning } from '@/shared/components/ui/FlatDrawing'

/** One stop of the workflow for each sign, in their order; the way goes from side to side. */
const stops: { icon: LucideIcon; x: number; y: number }[] = [
  { icon: Repeat, x: 90, y: 84 },
  { icon: Hourglass, x: 270, y: 84 },
  { icon: FileSpreadsheet, x: 450, y: 84 },
  { icon: Boxes, x: 450, y: 220 },
  { icon: Truck, x: 270, y: 220 },
  { icon: Store, x: 90, y: 220 },
  { icon: TrendingUp, x: 90, y: 356 },
]

const ways = ['M90 84H270', 'M270 84H450', 'M450 84V220', 'M450 220H270', 'M270 220H90', 'M90 220V356', 'M90 356H300']

/** The way of the orders: at every stop something holds them up, and at the end they pile up. */
export function JammedScene() {
  return (
    <Canvas w={540} h={430}>
      <path className={styles.backdrop} d="M16 214C8 82 110 12 270 14C432 16 532 88 526 220C520 346 420 418 262 416C108 414 24 340 16 214Z" />
      {ways.map((d, i) => (
        <g key={d}>
          <path className={styles.route} d={d} />
          <path className={styles.curve} d={d} pathLength={1} data-build="draw" data-at={i + 0.3} data-span="0.7" />
        </g>
      ))}
      {stops.map(({ icon, x, y }, i) => (
        <g key={i} data-point={i}>
          <rect className={styles.paper} x={x - 48} y={y - 42} width="96" height="84" rx="20" />
          <rect className={styles.area} x={x - 48} y={y - 42} width="96" height="84" rx="20" />
          <Tile icon={icon} x={x} y={y} at={0} size={52} blue={i % 2 === 1} />
          <g transform={`translate(${x + 42} ${y - 36}) scale(1.150)`}>
            <Warning x={0} y={0} at={i + 0.25} />
          </g>
        </g>
      ))}
      {/* The orders that wait */}
      {[
        [306, 368, 40], [350, 368, 40], [394, 368, 40], [328, 326, 40], [372, 326, 40], [350, 284, 40],
      ].map(([x = 0, y = 0, size], i) => (
        <g key={i} data-build="pop" data-at={i * 1.1} data-span="0.4">
          <rect className={i % 3 === 1 ? styles.blueTint : styles.violetTint} x={x} y={y} width={size} height="38" rx="6" />
          <rect className={styles.white} x={x + 15} y={y} width="10" height="14" rx="2" />
        </g>
      ))}
    </Canvas>
  )
}
