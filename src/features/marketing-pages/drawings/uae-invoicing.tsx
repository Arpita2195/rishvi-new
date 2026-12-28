import { BellRing, CalendarClock, CircleDollarSign, FileText, FileX2, Landmark, Network, Play, Plug, Scale, ScanSearch, Server, ShieldCheck, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Portrait } from '@/shared/components/ui/People'
import styles from './drawings.module.css'
import { Bar, Canvas, Invoice, Page, Somebody, Tick, Tile, Warning } from './flat'

// The drawings of the UAE E-Invoicing page, in page order.

/** An invoice goes from the ERP system through the network to the authority, in front of a skyline. */
export function UaeInvoiceScene() {
  return (
    <Canvas w={540} h={400}>
      <path className={styles.backdrop} d="M16 210C8 84 118 14 278 16C436 18 532 96 526 218C520 326 420 386 264 384C110 382 24 322 16 210Z" />
      <g className={styles.skyline}>
        <path d="M58 344V214H88V344ZM96 344V174L128 154V344ZM334 344V178H366V344ZM474 344V232H500V344Z" />
        <path d="M232 344V250H243V196H253V142H262V88H267V40H271V88H276V142H285V196H295V250H306V344Z" />
      </g>
      <g className={styles.skylineBlue}>
        <path d="M140 344V230H176V344ZM196 344V206A17 17 0 0 1 230 206V344Z" />
        <path d="M396 344C402 256 420 176 456 138V344ZM456 118H460V344H456Z" />
      </g>
      <rect className={styles.desk} x="22" y="344" width="496" height="12" rx="6" />

      <path className={styles.track} d="M170 250H282M282 250H396" />
      <path className={styles.curve} d="M170 250H396" pathLength={1} data-build="draw" data-at="0" data-span="0.7" />

      {/* The ERP system */}
      <Page x={20} y={176} w={176} h={138}>
        <Bar x={14} y={34} w={58} h={9} tone="navy" />
        {[56, 78, 100].map((y, i) => (
          <g key={y}>
            <rect className={i % 2 ? styles.blueSoft : styles.violetSoft} x="12" y={y} width="152" height="17" rx="6" />
            <Bar x={20} y={y + 5} w={[54, 70, 46][i] ?? 0} tone={i % 2 ? 'blueTint' : 'tint'} />
            <Bar x={126} y={y + 5} w={28} tone={i % 2 ? 'blue' : 'violet'} />
          </g>
        ))}
      </Page>
      <rect className={styles.navy} x="92" y="314" width="32" height="30" />
      <rect className={styles.navy} x="72" y="336" width="72" height="8" rx="4" />

      {/* The network */}
      <circle className={styles.halo} cx="288" cy="250" r="54" />
      <rect className={styles.frame} x="250" y="212" width="76" height="76" rx="22" />
      <Network className={styles.iconLight} x="270" y="232" size={36} strokeWidth={1.9} />
      <Tick x={324} y={216} at={0.4} />

      {/* The tax authority */}
      <path className={styles.paper} d="M384 232L450 192L516 232V244H384Z" />
      <circle className={styles.violet} cx="450" cy="224" r="9" />
      {[396, 424, 452, 480].map(x => (
        <rect key={x} className={styles.paper} x={x} y="248" width="20" height="78" rx="3" />
      ))}
      <rect className={styles.violet} x="386" y="242" width="128" height="9" rx="3" />
      <rect className={styles.violet} x="382" y="324" width="136" height="20" rx="4" />
      <Tick x={510} y={196} at={0.82} />

      <g data-build="move" data-x="-46" data-at="0.05" data-span="0.4">
        <Invoice x={204} y={218} scale={0.72} />
      </g>
      <g data-build="move" data-x="-40" data-at="0.4" data-span="0.4">
        <Invoice x={336} y={218} scale={0.72} blue />
      </g>
    </Canvas>
  )
}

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

/** Two of the team at a table, with the systems that they join behind them. */
export function AdvisersScene() {
  return (
    <Canvas w={540} h={400}>
      <path className={styles.backdrop} d="M20 204C12 84 122 18 276 20C432 22 528 96 522 214C516 322 418 382 266 380C114 378 28 318 20 204Z" />
      <Page x={120} y={28} w={300} h={178}>
        <path className={styles.track} d="M64 100H236" />
        <path className={styles.curve} d="M64 100H236" pathLength={1} data-build="draw" data-at="0" data-span="0.6" />
        <Tile icon={Server} x={54} y={100} at={0} size={54} blue />
        <Tile icon={Network} x={150} y={100} at={0.15} size={64} />
        <Tile icon={Landmark} x={246} y={100} at={0.3} size={54} blue />
        <Bar x={24} y={40} w={96} h={9} tone="navy" />
        <Tick x={176} y={70} at={0.5} />
        <Tick x={270} y={74} at={0.65} />
      </Page>
      <Somebody who="noah" x={134} y={240} scale={1.14} />
      <Somebody who="maya" x={404} y={240} scale={1.14} />
      <g transform="rotate(-5 270 300)">
        <Invoice x={226} y={246} scale={1.24} />
      </g>
      <rect className={styles.desk} x="14" y="366" width="512" height="14" rx="7" />
      <path className={styles.sleeve} d="M190 352C212 352 222 338 234 326" stroke="#7b61d9" />
      <circle cx="238" cy="320" r="11" fill="#8f5b3e" />
      <path className={styles.sleeve} d="M350 352C330 352 318 338 308 328" stroke="#6b3fd6" />
      <circle cx="303" cy="323" r="11" fill="#e3ab84" />
    </Canvas>
  )
}
