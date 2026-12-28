import { BarChart3, Calculator, ClipboardCheck, Cog, FileCheck2, FileText, Globe, Link2, Mail, MessagesSquare, Printer, Send, Settings, ShieldCheck, ShoppingCart, Store, Truck, Zap } from 'lucide-react'
import type { ReactNode } from 'react'
import { Portrait } from '@/shared/components/ui/People'
import styles from './drawings.module.css'
import { Area, Bar, Canvas, Invoice, Page, ShopFront, Somebody, Tick, Tile } from './flat'

// The drawings of the UK E-Invoicing page, in page order.

/** A card with structured data: names on the left, values on the right. */
function DataCard({ x, y, at }: { x: number; y: number; at: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect className={styles.frame} width="150" height="158" rx="16" />
      {[18, 32, 46].map(dot => (
        <circle key={dot} className={styles.dot} cx={dot} cy="17" r="3.500" />
      ))}
      {[36, 60, 84, 108, 132].map((row, i) => (
        <g key={row}>
          <Bar x={16} y={row} w={[34, 44, 30, 40, 34][i] ?? 0} h={9} tone="tint" at={at + i * 0.08} />
          <Bar x={74} y={row} w={[58, 40, 50, 30, 54][i] ?? 0} h={9} tone="blue" at={at + 0.06 + i * 0.08} />
        </g>
      ))}
    </g>
  )
}

/** A paper invoice of one business becomes data for the other, in front of a skyline. */
export function UkInvoiceScene() {
  return (
    <Canvas w={540} h={380}>
      <g className={styles.skylineBlue}>
        <path d="M44 336V126H40V116H46L60 66L74 116H80V126H76V336Z" />
        <path d="M352 336C342 246 352 152 374 122C396 152 406 246 396 336Z" />
      </g>
      <g className={styles.skyline}>
        <path d="M438 336L470 52L502 336ZM86 336V252H128V336ZM196 336V214H232V336ZM244 336V176L282 158V336ZM296 336V236H340V336Z" />
      </g>
      <circle className={styles.white} cx="60" cy="146" r="11" />
      <path className={styles.clock} d="M60 139V146H65" />
      <g className={styles.wheel}>
        <circle cx="160" cy="214" r="72" />
        <path d="M160 142V286M88 214H232M109 163L211 265M211 163L109 265M160 214L128 336M160 214L192 336" />
      </g>
      <rect className={styles.desk} x="10" y="336" width="520" height="12" rx="6" />

      <ShopFront x={14} y={229} scale={1.16} />
      <ShopFront x={400} y={229} scale={1.16} blue />

      <g transform="rotate(-6 178 160)">
        <Invoice x={112} y={82} scale={2} />
      </g>
      <DataCard x={302} y={78} at={0.15} />
      <path className={styles.track} d="M136 306H404" />
      <path className={styles.curve} d="M136 306H404" pathLength={1} data-build="draw" data-at="0" data-span="0.7" />
      <Tick x={270} y={306} at={0.4} />
      <circle className={styles.halo} cx="270" cy="160" r="38" />
      <Tile icon={Zap} x={270} y={160} at={0} size={56} blue />
      <Tick x={448} y={82} at={0.7} />
    </Canvas>
  )
}

/** The invoicing system, with one area for each of the six capabilities and in their order. */
export function InvoicingHubScene() {
  return (
    <Canvas w={520} h={500}>
      <path className={styles.backdrop} d="M22 246C16 96 122 12 266 14C416 16 510 112 504 262C498 402 398 490 254 488C108 486 28 396 22 246Z" />
      <rect className={styles.paper} x="26" y="30" width="468" height="440" rx="20" />
      <path className={styles.frame} d="M26 70V50A20 20 0 0 1 46 30H474A20 20 0 0 1 494 50V70Z" />
      {[48, 64, 80].map(x => (
        <circle key={x} className={styles.dot} cx={x} cy="50" r="4.500" />
      ))}

      <Area point={0} x={40} y={84} w={214} h={120} solid>
        <rect className={styles.violetSoft} x="44" y="88" width="206" height="112" rx="12" />
        <ClipboardCheck className={styles.icon} x="60" y="104" size={30} strokeWidth={2} />
        <Bar x={102} y={108} w={90} h={9} tone="navy" />
        <Bar x={102} y={124} w={62} />
        {[150, 172].map((y, i) => (
          <g key={y}>
            <rect className={styles.white} x="60" y={y} width="174" height="11" rx="5.500" />
            <Bar x={60} y={y} w={[136, 104][i] ?? 0} h={11} tone={i ? 'blue' : 'violet'} />
          </g>
        ))}
      </Area>
      <Area point={1} x={40} y={212} w={214} h={120} solid>
        <rect className={styles.blueSoft} x="44" y="216" width="206" height="112" rx="12" />
        <path className={styles.connection} d="M84 272H210" />
        <Tile icon={Calculator} x={84} y={272} at={1} size={46} blue />
        <Tile icon={Link2} x={147} y={272} at={1.1} size={56} />
        <Tile icon={ShoppingCart} x={210} y={272} at={1.2} size={46} blue />
      </Area>
      <Area point={2} x={40} y={340} w={214} h={120} solid>
        <rect className={styles.violetSoft} x="44" y="344" width="206" height="112" rx="12" />
        <Invoice x={62} y={361} />
        <path className={styles.connection} d="M130 400H160" />
        <Invoice x={174} y={361} blue />
        <Tile icon={Zap} x={147} y={400} at={2.2} size={34} />
      </Area>
      <Area point={3} x={266} y={84} w={214} h={120} solid>
        <rect className={styles.blueSoft} x="270" y="88" width="206" height="112" rx="12" />
        <Tile icon={ShieldCheck} x={318} y={144} at={3} size={64} />
        {[112, 138, 164].map((y, i) => (
          <g key={y}>
            <circle className={styles.blue} cx="374" cy={y + 5} r="8" />
            <path className={styles.tickLine} d={`M370.500 ${y + 5}L373 ${y + 7.5}L377.500 ${y + 2.5}`} />
            <Bar x={390} y={y + 1} w={[70, 54, 62][i] ?? 0} tone="blueTint" h={8} />
          </g>
        ))}
      </Area>
      <Area point={4} x={266} y={212} w={214} h={120} solid>
        <rect className={styles.violetSoft} x="270" y="216" width="206" height="112" rx="12" />
        <path className={styles.connection} d="M308 272H344C372 272 356 244 384 244H426M344 272C372 272 356 300 384 300H426" />
        <Tile icon={FileText} x={308} y={272} at={4} size={46} />
        <rect className={styles.navy} x="346" y="260" width="24" height="24" rx="6" transform="rotate(45 358 272)" />
        <Tile icon={FileCheck2} x={434} y={244} at={4.2} size={40} blue />
        <Tile icon={Send} x={434} y={300} at={4.3} size={40} />
      </Area>
      <Area point={5} x={266} y={340} w={214} h={120} solid>
        <rect className={styles.blueSoft} x="270" y="344" width="206" height="112" rx="12" />
        {[30, 46, 38, 62, 78].map((h, i) => (
          <rect key={h} className={i % 2 ? styles.blue : styles.violet} x={290 + i * 34} y={442 - h} width="22" height={h} rx="5" />
        ))}
        <path className={styles.connection} d="M300 398L335 384L369 392L403 368L438 352" />
      </Area>
    </Canvas>
  )
}

/** Paper, print and e-mail on one side; the invoices of all systems in one place on the other. */
export function TransitionScene() {
  return (
    <Canvas w={540} h={360}>
      <path className={styles.backdrop} d="M20 186C12 76 122 16 276 18C432 20 528 88 522 194C516 290 418 344 266 342C114 340 28 288 20 186Z" />
      {[[58, 214, -9], [84, 196, 5], [46, 176, -4], [78, 156, 7]].map(([x = 0, y = 0, turn = 0], i) => (
        <g key={y} transform={`rotate(${turn} ${x + 40} ${y + 50})`}>
          <Invoice x={x} y={y - 6} scale={1.24} blue={i % 2 === 1} />
        </g>
      ))}
      <g transform="translate(72 90)">
        <rect className={styles.paper} x="-28" y="-24" width="56" height="48" rx="14" />
        <Mail className={styles.iconMuted} x="-13" y="-13" size={26} strokeWidth={2} />
      </g>
      <g transform="translate(150 84)">
        <rect className={styles.paper} x="-28" y="-24" width="56" height="48" rx="14" />
        <Printer className={styles.iconMuted} x="-13" y="-13" size={26} strokeWidth={2} />
      </g>
      <path className={styles.route} d="M178 196H262" />
      <path className={styles.curve} d="M178 196H262M262 196L248 184M262 196L248 208" pathLength={1} data-build="draw" data-at="0" data-span="0.4" />
      <Page x={276} y={62} w={236} h={222}>
        <Bar x={18} y={38} w={86} h={10} tone="navy" />
        {[62, 100, 138, 176].map((y, i) => (
          <g key={y}>
            <rect className={i % 2 ? styles.blueSoft : styles.violetSoft} x="14" y={y} width="208" height="30" rx="9" />
            <FileText className={i % 2 ? styles.iconBlue : styles.icon} x="24" y={y + 6} size={18} strokeWidth={2.2} />
            <Bar x={52} y={y + 11} w={[88, 70, 98, 78][i] ?? 0} h={8} tone={i % 2 ? 'blueTint' : 'tint'} at={0.2 + i * 0.12} />
            <Tick x={200} y={y + 15} at={0.4 + i * 0.13} />
          </g>
        ))}
      </Page>
      <Tile icon={Cog} x={276} y={270} at={0.2} size={58} blue />
    </Canvas>
  )
}

/** Somebody of the team with the plan for the years up to the change. */
export function PlannerScene() {
  return (
    <Canvas w={540} h={400}>
      <path className={styles.backdrop} d="M18 206C10 84 120 16 280 18C436 20 530 98 524 216C518 322 420 382 266 380C112 378 26 318 18 206Z" />
      <rect className={styles.paper} x="196" y="42" width="310" height="228" rx="18" />
      <path className={styles.violet} d="M196 86V60A18 18 0 0 1 214 42H488A18 18 0 0 1 506 60V86Z" />
      {[250, 351, 452].map(x => (
        <rect key={x} className={styles.navy} x={x - 5} y="30" width="10" height="26" rx="5" />
      ))}
      {Array.from({ length: 15 }, (_, i) => {
        const x = 214 + (i % 5) * 57
        const y = 104 + Math.floor(i / 5) * 53
        return <rect key={i} className={i % 2 ? styles.blueSoft : styles.violetSoft} x={x} y={y} width="46" height="42" rx="10" />
      })}
      {[[237, 125], [351, 125], [294, 178], [408, 178]].map(([x = 0, y = 0], i) => (
        <Tick key={i} x={x} y={y} at={0.08 + i * 0.14} />
      ))}
      <Tile icon={FileCheck2} x={465} y={231} at={0.62} size={56} />
      <Somebody who="lena" x={112} y={226} scale={1.22} />
      <rect className={styles.desk} x="14" y="362" width="512" height="14" rx="7" />
      <path className={styles.sleeve} d="M172 346C200 344 214 318 226 292" stroke="#2f6fc4" />
      <circle cx="230" cy="283" r="12" fill="#f0bf9c" />
      <rect className={styles.paper} x="318" y="292" width="132" height="70" rx="10" />
      <rect className={styles.frame} x="326" y="300" width="116" height="62" rx="6" />
      <Bar x={340} y={316} w={54} h={8} tone="blueTint" />
      <Bar x={340} y={332} w={78} h={8} tone="tint" />
    </Canvas>
  )
}

const Small = (props: { children: ReactNode }) => <Canvas w={300} h={140} {...props} />

/** A talk about what comes. */
export function ConsultationScene() {
  return (
    <Small>
      <Portrait id="uk-consult-sam" who="sam" x={62} y={78} r={52} />
      <Portrait id="uk-consult-maya" who="maya" x={238} y={78} r={52} />
      <Tile icon={MessagesSquare} x={150} y={52} at={0.1} size={60} blue />
      <Bar x={122} y={98} w={56} h={8} tone="tint" at={0.3} />
      <Bar x={132} y={114} w={36} h={8} tone="tint" at={0.4} />
    </Small>
  )
}

/** E-invoicing is put into the system that is there. */
export function RolloutScene() {
  return (
    <Small>
      <Page x={30} y={8} w={240} h={124}>
        <rect className={styles.violetSoft} x="12" y="32" width="58" height="80" rx="10" />
        {[42, 58, 74, 90].map((y, i) => (
          <Bar key={y} x={21} y={y} w={[38, 28, 40, 32][i] ?? 0} tone={i === 1 ? 'violet' : 'tint'} />
        ))}
        <rect className={styles.slot} x="82" y="32" width="146" height="80" rx="12" />
      </Page>
      <g data-build="move" data-y="-26" data-at="0.1" data-span="0.4">
        <rect className={styles.blueSoft} x="118" y="46" width="134" height="68" rx="9" />
        <Invoice x={130} y={52} scale={0.72} blue />
        <Bar x={186} y={62} w={54} h={8} tone="blue" />
        <Bar x={186} y={78} w={38} h={8} tone="blueTint" />
        <Bar x={186} y={94} w={46} h={8} tone="blueTint" />
      </g>
      <Tick x={266} y={112} at={0.65} />
    </Small>
  )
}

/** How far the business is, and what is still missing. */
export function GaugeScene() {
  return (
    <Small>
      <path className={styles.gauge} d="M34 112A62 62 0 0 1 158 112" />
      <path className={styles.gaugeOn} d="M34 112A62 62 0 0 1 158 112" pathLength={1} data-build="draw" data-at="0" data-span="0.6" />
      <path className={styles.connection} d="M96 112L128 78" />
      <circle className={styles.navy} cx="96" cy="112" r="9" />
      <rect className={styles.paper} x="182" y="16" width="102" height="110" rx="13" />
      {[30, 60, 90].map((y, i) => (
        <g key={y}>
          <Tick x={204} y={y + 10} at={0.2 + i * 0.2} />
          <Bar x={226} y={y + 6} w={[44, 34, 40][i] ?? 0} h={8} tone={i % 2 ? 'blueTint' : 'tint'} />
        </g>
      ))}
    </Small>
  )
}

/** Businesses all around exchange their invoices. */
export function ExchangeScene() {
  const places = [
    { icon: Store, x: 270, y: 58 },
    { icon: Calculator, x: 436, y: 132 },
    { icon: Truck, x: 436, y: 284 },
    { icon: BarChart3, x: 270, y: 354 },
    { icon: Settings, x: 104, y: 284 },
    { icon: ShoppingCart, x: 104, y: 132 },
  ]
  return (
    <Canvas w={540} h={410}>
      <path className={styles.backdrop} d="M18 206C10 84 120 12 280 14C436 16 530 98 524 216C518 326 420 398 266 396C112 394 26 322 18 206Z" />
      <circle className={styles.route} cx="270" cy="207" r="150" />
      {places.map(({ x, y }, i) => (
        <path key={i} className={i % 2 ? styles.curveBlue : styles.curve} d={`M270 207L${x} ${y}`} pathLength={1} data-build="draw" data-at={i * 0.08} data-span="0.4" />
      ))}
      <circle className={styles.halo} cx="270" cy="207" r="82" />
      <circle className={styles.frame} cx="270" cy="207" r="60" />
      <Globe className={styles.iconLight} x="230" y="167" size={80} strokeWidth={1.3} />
      {places.map(({ icon, x, y }, i) => (
        <g key={i}>
          <rect className={styles.paper} x={x - 42} y={y - 38} width="84" height="76" rx="20" />
          <Tile icon={icon} x={x} y={y} at={0.05 + i * 0.06} size={48} blue={i % 2 === 1} />
        </g>
      ))}
      <Invoice x={336} y={142} scale={0.62} at={0.4} blue />
      <Invoice x={166} y={222} scale={0.62} at={0.5} />
      <Invoice x={336} y={226} scale={0.62} at={0.6} />
      <Invoice x={166} y={138} scale={0.62} at={0.7} blue />
    </Canvas>
  )
}
