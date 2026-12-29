import { BellRing, Clock3, FileCheck2, Mail, Table2, Zap } from 'lucide-react'
import { Portrait } from '@/shared/components/ui/People'
import { drawingStyles as styles, Bar, Canvas, Tick, Tile } from '@/shared/components/ui/FlatDrawing'

const results = [
  { icon: Table2, x: 108 },
  { icon: FileCheck2, x: 300 },
  { icon: BellRing, x: 492 },
]

/** A flow that builds itself: something arrives, somebody approves it, and three things happen at once. */
export function FlowScene() {
  const trunk = 'M300 100V148M300 262V300'
  const branches = 'M300 300H130Q108 300 108 322V360M300 300V360M300 300H470Q492 300 492 322V360'
  return (
    <Canvas w={600} h={486}>
      <path className={styles.backdrop} d="M16 250C8 98 136 14 306 16C478 18 592 116 584 262C576 400 454 474 292 472C130 470 24 394 16 250Z" />
      <path className={styles.track} d={trunk} />
      <path className={styles.track} d={branches} />
      <path className={styles.curve} d="M300 100V148" pathLength={1} data-build="draw" data-at="0.12" data-span="0.12" />
      <path className={styles.curve} d="M300 262V300" pathLength={1} data-build="draw" data-at="0.42" data-span="0.1" />
      {['M300 300H130Q108 300 108 322V360', 'M300 300V360', 'M300 300H470Q492 300 492 322V360'].map(d => (
        <path key={d} className={styles.curve} d={d} pathLength={1} data-build="draw" data-at="0.52" data-span="0.2" />
      ))}

      {/* What starts it */}
      <rect className={styles.paper} x="176" y="28" width="248" height="76" rx="16" />
      <Tile icon={Mail} x={216} y={66} at={0} size={50} blue />
      <Bar x={256} y={50} w={104} h={10} tone="navy" />
      <Bar x={256} y={70} w={142} h={8} at={0.05} />
      <Tile icon={Zap} x={300} y={126} at={0.16} size={32} />

      {/* The approval */}
      <rect className={styles.paper} x="140" y="150" width="320" height="114" rx="18" />
      <Portrait id="flow-lena" who="lena" x={198} y={207} r={40} />
      <Bar x={256} y={172} w={120} h={10} tone="navy" />
      <Bar x={256} y={192} w={176} h={8} />
      <rect className={styles.violet} x="256" y="214" width="98" height="32" rx="10" />
      <path className={styles.markTick} d="M297 230L303 236L314 224" />
      <rect className={styles.violetSoft} x="364" y="214" width="70" height="32" rx="10" />
      <Clock3 className={styles.icon} x="389" y="220" size={20} strokeWidth={2.2} />
      <Tick x={458} y={154} at={0.36} />

      {/* What happens then */}
      {results.map(({ icon, x }, i) => (
        <g key={x}>
          <rect className={styles.paper} x={x - 82} y="360" width="164" height="90" rx="16" />
          <Tile icon={icon} x={x - 44} y={405} at={0.62 + i * 0.05} size={50} blue={i === 1} />
          <Bar x={x - 6} y={386} w={64} h={9} tone="navy" />
          <Bar x={x - 6} y={404} w={74} h={7} at={0.68 + i * 0.05} />
          <Bar x={x - 6} y={418} w={50} h={7} at={0.72 + i * 0.05} />
          <Tick x={x + 78} y={364} at={0.8 + i * 0.05} />
        </g>
      ))}
    </Canvas>
  )
}
