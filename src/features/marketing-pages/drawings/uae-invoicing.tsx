import { BellRing, CalendarClock, CircleDollarSign, FileText, FileX2, Landmark, Network, Play, Plug, Scale, ScanSearch, Server, ShieldCheck, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Portrait } from '@/shared/components/ui/People'
import { drawingStyles as styles, Bar, Canvas, Invoice, Page, Tick, Tile, Warning } from '@/shared/components/ui/FlatDrawing'

// The drawings of the risks and services on the UAE E-Invoicing page, in page order.

const stops: { icon: LucideIcon; x: number; y: number }[] = [
  { icon: FileX2, x: 90, y: 74 },
  { icon: CircleDollarSign, x: 270, y: 74 },
  { icon: Plug, x: 450, y: 74 },
  { icon: CalendarClock, x: 450, y: 222 },
  { icon: Scale, x: 270, y: 222 },
]
const ways = ['M90 74H270', 'M270 74H450', 'M450 74V222', 'M450 222H270', 'M270 222H150']

/** The way of an invoice: something holds it up at every stop, one for each risk, and the invoices pile up. */
export function StuckScene() {
  return (
    <Canvas w={540} h={318}>
      <path className={styles.backdrop} d="M16 160C8 60 110 8 270 10C432 12 532 66 526 162C520 256 420 310 262 308C108 306 24 252 16 160Z" />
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
      {[[92, 196], [72, 204], [52, 196], [32, 206]].map(([x = 0, y = 0], i) => (
        <Invoice key={x} x={x} y={y - i * 3} scale={0.9} at={i + 0.4} blue={i % 2 === 1} />
      ))}
    </Canvas>
  )
}

const Service = (props: { children: ReactNode }) => <Canvas w={380} h={200} {...props} />

/** The systems are looked through, and the gap is found. */
export function ReadinessScene() {
  return (
    <Service>
      <rect className={styles.paper} x="38" y="14" width="200" height="172" rx="16" />
      <Bar x={58} y={34} w={82} h={10} tone="navy" />
      {[64, 98, 132].map((y, i) => (
        <g key={y}>
          <rect className={i === 2 ? styles.slot : styles.violetSoft} x="56" y={y} width="164" height="26" rx="8" />
          <Bar x={68} y={y + 10} w={[80, 62, 48][i] ?? 0} tone={i === 1 ? 'blueTint' : 'tint'} />
          {i < 2 && <Tick x={204} y={y + 13} at={0.1 + i * 0.15} />}
        </g>
      ))}
      <path className={styles.handle} d="M284 172L316 196" />
      <circle className={styles.lens} cx="250" cy="142" r="42" />
      <Warning x={250} y={142} at={0.5} />
      <Tile icon={ScanSearch} x={320} y={58} at={0.2} size={60} blue />
    </Service>
  )
}

/** The ERP system is joined to the network. */
export function ErpScene() {
  return (
    <Service>
      <path className={styles.track} d="M150 100H262" />
      <path className={styles.curve} d="M150 100H262" pathLength={1} data-build="draw" data-at="0" data-span="0.6" />
      <Page x={14} y={36} w={142} h={128}>
        {[34, 60, 86].map((y, i) => (
          <g key={y}>
            <rect className={i % 2 ? styles.blueTint : styles.violetTint} x="14" y={y} width="20" height="20" rx="6" />
            <Bar x={42} y={y + 6} w={[80, 58, 70][i] ?? 0} />
          </g>
        ))}
      </Page>
      <circle className={styles.halo} cx="300" cy="100" r="66" />
      {[[300, 34], [357, 133], [243, 133]].map(([x = 0, y = 0], i) => (
        <g key={i}>
          <path className={styles.curve} d={`M300 100L${x} ${y}`} pathLength={1} data-build="draw" data-at={0.3 + i * 0.1} data-span="0.3" />
          <circle className={i % 2 ? styles.blue : styles.violet} cx={x} cy={y} r="13" />
        </g>
      ))}
      <Tile icon={Network} x={300} y={100} at={0.1} size={62} />
      <g data-build="move" data-x="-34" data-at="0.2" data-span="0.5">
        <Invoice x={190} y={77} scale={0.6} blue />
      </g>
    </Service>
  )
}

/** Three providers, and the one that fits. */
export function ProviderScene() {
  return (
    <Service>
      {[20, 260].map((x, i) => (
        <g key={x}>
          <rect className={styles.paper} x={x} y="42" width="100" height="126" rx="14" />
          <rect className={styles.violetSoft} x={x + 28} y="58" width="44" height="44" rx="13" />
          <Server className={styles.iconMuted} x={x + 39} y="69" size={22} strokeWidth={2} />
          <Bar x={x + 18} y={116} w={64} />
          <Bar x={x + 18} y={132} w={i ? 36 : 48} />
          <Bar x={x + 18} y={148} w={i ? 52 : 30} />
        </g>
      ))}
      <rect className={styles.paper} x="126" y="16" width="128" height="170" rx="18" />
      <rect className={styles.chosen} x="126" y="16" width="128" height="170" rx="18" />
      <Tile icon={ShieldCheck} x={190} y={62} at={0} size={60} />
      {[108, 128, 148].map((y, i) => (
        <Bar key={y} x={148} y={y} w={84} h={9} tone={i === 1 ? 'blue' : 'violet'} at={0.2 + i * 0.12} />
      ))}
      <Tick x={250} y={24} at={0.65} />
    </Service>
  )
}

/** Every field gets its place in the new format. */
export function MappingScene() {
  const lines = [[52, 52], [84, 116], [116, 84], [148, 148]]
  return (
    <Service>
      <rect className={styles.paper} x="16" y="16" width="130" height="168" rx="14" />
      <rect className={styles.frame} x="234" y="16" width="130" height="168" rx="14" />
      <Bar x={32} y={30} w={50} h={9} tone="navy" />
      <Bar x={250} y={30} w={50} h={9} tone="white" />
      {lines.map(([from = 0, to = 0], i) => (
        <g key={from}>
          <path className={i % 2 ? styles.curveBlue : styles.curve} d={`M138 ${from + 12}C184 ${from + 12} 196 ${to + 12} 242 ${to + 12}`} pathLength={1} data-build="draw" data-at={i * 0.14} data-span="0.4" />
          <rect className={i % 2 ? styles.blueSoft : styles.violetSoft} x="30" y={from} width="102" height="24" rx="7" />
          <Bar x={40} y={from + 9} w={[60, 46, 72, 52][i] ?? 0} tone={i % 2 ? 'blue' : 'violet'} />
          <circle className={i % 2 ? styles.blue : styles.violet} cx="138" cy={from + 12} r="6" />
          <rect className={styles.white} x="248" y={to} width="102" height="24" rx="7" opacity="0.140" />
          <Bar x={262} y={to + 9} w={[60, 46, 72, 52][i] ?? 0} tone={i % 2 ? 'blueTint' : 'tint'} at={0.36 + i * 0.12} />
          <circle className={i % 2 ? styles.blue : styles.violet} cx="242" cy={to + 12} r="6" />
        </g>
      ))}
    </Service>
  )
}

/** A trial run: every invoice is checked from one end to the other. */
export function TestingScene() {
  return (
    <Service>
      <Page x={30} y={12} w={320} h={176}>
        <circle className={styles.violet} cx="38" cy="50" r="17" />
        <Play className={styles.iconLight} x="31" y="42" size={16} fill="currentColor" />
        <rect className={styles.violetSoft} x="68" y="44" width="228" height="12" rx="6" />
        <Bar x={68} y={44} w={228} h={12} tone="violet" at={0.1} />
        {[78, 110, 142].map((y, i) => (
          <g key={y}>
            <rect className={i % 2 ? styles.blueSoft : styles.light} x="20" y={y} width="280" height="24" rx="8" />
            <FileText className={i % 2 ? styles.iconBlue : styles.icon} x="30" y={y + 4} size={16} strokeWidth={2.2} />
            <Bar x={56} y={y + 9} w={[96, 124, 80][i] ?? 0} tone={i % 2 ? 'blueTint' : 'tint'} />
            <Tick x={280} y={y + 12} at={0.3 + i * 0.2} />
          </g>
        ))}
      </Page>
    </Service>
  )
}

/** Somebody keeps an eye on the rules. */
export function AdvisoryScene() {
  return (
    <Service>
      <Portrait id="uae-advisory" who="lena" x={110} y={102} r={80} />
      <g data-build="move" data-x="26" data-at="0" data-span="0.4">
        <rect className={styles.paper} x="170" y="26" width="190" height="62" rx="16" />
        <Tile icon={BellRing} x={204} y={57} at={0} size={40} />
        <Bar x={236} y={44} w={96} h={8} tone="navy" />
        <Bar x={236} y={62} w={72} />
      </g>
      <g data-build="move" data-x="26" data-at="0.3" data-span="0.4">
        <rect className={styles.paper} x="192" y="108" width="168" height="62" rx="16" />
        <Tile icon={Landmark} x={226} y={139} at={0.3} size={40} blue />
        <Bar x={258} y={126} w={80} h={8} tone="navy" />
        <Bar x={258} y={144} w={56} />
      </g>
      <Tick x={356} y={108} at={0.7} />
    </Service>
  )
}
