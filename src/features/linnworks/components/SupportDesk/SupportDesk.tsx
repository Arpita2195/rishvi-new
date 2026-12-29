import { Headset, PackageSearch, RefreshCw, Truck, Wrench } from 'lucide-react'
import { Person, people } from '@/shared/components/ui/People'
import { Bar, Canvas, drawingStyles, Page, Tick, Tile, Warning } from '@/shared/components/ui/FlatDrawing'
import styles from './SupportDesk.module.css'

/** Three problems: stock, order sync and shipping labels. */
const tickets = [
  { y: 44, icon: PackageSearch, width: 118 },
  { y: 110, icon: RefreshCw, width: 92 },
  { y: 176, icon: Truck, width: 134 },
]

/** Support tickets that come in with a warning and get ticked off by someone at the desk. */
export function SupportDesk() {
  return (
    <Canvas w={460} h={320}>
      <circle className={drawingStyles.halo} cx="330" cy="170" r="128" />
      <Page x={14} y={28} w={270} h={246}>
        {tickets.map(({ y, icon, width }, i) => (
          <g key={y}>
            <rect className={drawingStyles.light} x="14" y={y - 8} width="242" height="56" rx="12" />
            <Tile icon={icon} x={44} y={y + 20} at={0.05 + i * 0.1} size={38} blue={i === 1} />
            <Bar x={74} y={y + 9} w={width} h={8} tone="navy" at={0.1 + i * 0.1} />
            <Bar x={74} y={y + 27} w={width - 30} at={0.15 + i * 0.1} />
            <Warning x={232} y={y + 20} at={0.2 + i * 0.08} />
            <Tick x={232} y={y + 20} at={0.55 + i * 0.16} />
          </g>
        ))}
      </Page>

      <g transform="translate(360 168)">
        <Person look={people.maya} />
        {/* The headset: its band, the two ear pads and the microphone */}
        <path className={styles.band} d="M-26 2C-30 -46 30 -46 26 2" />
        <rect className={styles.pad} x="-31" y="-6" width="11" height="22" rx="5.5" />
        <rect className={styles.pad} x="20" y="-6" width="11" height="22" rx="5.5" />
        <path className={styles.mic} d="M-26 14C-26 26 -18 28 -8 27" />
        <circle className={styles.pad} cx="-7" cy="27" r="4" />
      </g>
      <rect className={drawingStyles.desk} x="262" y="282" width="190" height="14" rx="7" />

      <Tile icon={Headset} x={318} y={52} at={0.4} />
      <Tile icon={Wrench} x={418} y={76} at={0.7} size={40} blue />
    </Canvas>
  )
}
