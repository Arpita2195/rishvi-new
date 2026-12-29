import { Boxes, Calculator, ChartColumn, Clock, Cog, Database, Hand, Layers, ListChecks, Network, Package, PackageCheck, ReceiptText, Route, Search, ShoppingCart, Store, Truck, Weight, Workflow } from 'lucide-react'
import { Bar, drawingStyles as flat, Page, Tick, Tile, Warning } from '@/shared/components/ui/FlatDrawing'
import { AtDesk, Card, Desk, Flow, Glyph, Laptop, Level, Parcel, partStyles as styles, Pill, Pop, Row, Scene, Words } from './parts'

// The drawings of Optimisation, Automation & Rules Engine and API Integration. The names and figures in them are samples.

/** The parts of a setup are checked one after another and put right. */
export function SetupCheckScene() {
  const parts = [
    { icon: Route, label: 'Order flow' },
    { icon: Boxes, label: 'Stock rules' },
    { icon: Network, label: 'Channel mappings' },
    { icon: ChartColumn, label: 'Reporting setup' },
  ]
  return (
    <Scene h={620}>
      <Page x={56} y={34} w={428} h={352}>
        <Words x={24} y={58} size={18} head>
          Your Linnworks setup
        </Words>
        {parts.map(({ icon, label }, i) => (
          <g key={label}>
            <Row x={20} y={78 + i * 65} w={388} h={54} icon={icon} label={label} />
            <Level x={214} y={100 + i * 65} w={124} part={[0.86, 0.94, 0.78, 0.9][i] ?? 0.8} blue={i % 2 === 1} at={0.15 + i * 0.14} />
            <Warning x={376} y={105 + i * 65} at={i * 0.04} />
            <Tick x={376} y={105 + i * 65} at={0.3 + i * 0.16} />
          </g>
        ))}
      </Page>
      <g className={styles.turn}>
        <Glyph icon={Cog} x={440} y={444} size={92} />
      </g>
      <g className={styles.turn}>
        <Glyph icon={Cog} x={374} y={502} size={60} tone="iconBlue" />
      </g>
      <AtDesk who="noah" x={136} y={576} scale={1.2} />
      <Laptop x={262} y={576} w={116} />
      <Desk y={576} />
    </Scene>
  )
}

/** Parcels leave one after another while the reports above keep up. */
export function SmoothRunScene() {
  return (
    <Scene h={490}>
      <Page x={60} y={28} w={284} h={226}>
        <Words x={20} y={54} size={17} head>
          Reporting
        </Words>
        {[46, 70, 92, 116, 138].map((h, i) => (
          <rect key={h} className={i % 2 ? flat.blue : flat.violet} x={22 + i * 50} y={208 - h} width="32" height={h} rx="6" data-build="grow" data-at={0.1 + i * 0.1} data-span="0.25" />
        ))}
      </Page>
      <Pop x={436} y={84} at={0.3} sway>
        <Card x={-70} y={-46} w={140} h={92}>
          <Glyph icon={Clock} x={36} y={46} size={34} />
          <Bar x={64} y={30} w={58} h={10} tone="violet" />
          <Bar x={64} y={52} w={40} h={10} tone="blueTint" />
        </Card>
      </Pop>
      <Pop x={436} y={196} at={0.4} sway>
        <Card x={-70} y={-40} w={140} h={80}>
          <Glyph icon={ListChecks} x={36} y={40} size={34} tone="iconBlue" />
          <Bar x={64} y={26} w={58} h={10} />
          <Bar x={64} y={46} w={46} h={10} />
        </Card>
      </Pop>
      <rect className={flat.frame} x="30" y="388" width="350" height="22" rx="11" />
      {[56, 130, 204, 278, 352].map(x => (
        <circle key={x} className={flat.violetTint} cx={x} cy="399" r="6" />
      ))}
      <Flow d="M30 432H400" at={0.2} span={0.5} />
      {[46, 156, 266].map((x, i) => (
        <g key={x} data-build="move" data-x="-60" data-at={0.2 + i * 0.12} data-span="0.35">
          <Parcel x={x} y={313} scale={1.42} blue={i === 1} />
          <Tick x={x + 82} y={316} at={0.6 + i * 0.1} />
        </g>
      ))}
      <Tile icon={Truck} x={450} y={362} at={0.5} size={108} blue />
    </Scene>
  )
}

/** A lens over a workflow finds where time is lost. */
export function ReviewScene() {
  return (
    <Scene h={340}>
      <Flow d="M82 178H458" at={0} span={0.6} />
      {[ShoppingCart, ListChecks, Boxes, Truck].map((icon, i) => (
        <Tile key={i} icon={icon} x={86 + i * 122} y={178} at={0.05 + i * 0.12} size={70} blue={i % 2 === 1} />
      ))}
      <Pop x={330} y={172} at={0.55} sway>
        <path className={flat.handle} d="M46 48L84 92" strokeWidth={14} />
        <circle className={flat.lens} r="66" />
        <Glyph icon={Clock} x={0} y={0} size={58} tone="iconBlue" />
      </Pop>
      <Pop x={92} y={52} at={0.7}>
        <Pill x={0} y={0} size={17} tone="white">
          Time lost here
        </Pill>
      </Pop>
      <path className={flat.plotLine} d="M236 70C284 74 306 82 318 100" />
      <Pop x={70} y={252} at={0.8}>
        <Pill x={0} y={0} size={17} tone="strong">
          Review ready
        </Pill>
      </Pop>
    </Scene>
  )
}

/** An order meets the rules and takes the right way by itself. */
export function RulesScene() {
  const rules = [
    { icon: Store, label: 'Which channel?', y: 160 },
    { icon: Weight, label: 'How heavy?', y: 258 },
  ]
  const ends = [
    { icon: Truck, label: 'Ship', x: 104 },
    { icon: Hand, label: 'Hold', x: 270 },
    { icon: Calculator, label: 'Payment', x: 436 },
  ]
  return (
    <Scene h={530}>
      <Flow d="M270 90V330" at={0} span={0.4} />
      {ends.map(({ x }, i) => (
        <Flow key={x} d={`M270 320C270 366 ${x} 346 ${x} 396`} at={0.4 + i * 0.06} wait={0.8 + i * 0.9} blue={i === 1} />
      ))}
      <Card x={150} y={28} w={240} h={70} rx={18}>
        <Tile icon={ShoppingCart} x={40} y={35} at={0} size={46} blue />
        <Words x={76} y={41} size={18} head>
          New order
        </Words>
      </Card>
      {rules.map(({ icon, label, y }, i) => (
        <Pop key={label} x={270} y={y} at={0.1 + i * 0.16}>
          <Card x={-150} y={-32} w={300} h={70} dark rx={18}>
            <Glyph icon={icon} x={38} y={35} size={30} tone="iconLight" />
            <Words x={68} y={41} size={18} tone="light" head>
              {label}
            </Words>
            <rect className={flat.violet} x="232" y="22" width="48" height="26" rx="13" />
            <circle className={flat.white} cx="266" cy="35" r="9" />
          </Card>
        </Pop>
      ))}
      {ends.map(({ icon, label, x }, i) => (
        <Pop key={label} x={x} y={440} at={0.55 + i * 0.12}>
          <Card x={-70} y={-48} w={140} h={114}>
            <Glyph icon={icon} x={70} y={42} size={42} tone={i === 1 ? 'iconBlue' : 'icon'} />
            <Words x={70} y={92} size={18} anchor="middle" head>
              {label}
            </Words>
          </Card>
          <Tick x={64} y={-44} at={0.75 + i * 0.08} />
        </Pop>
      ))}
    </Scene>
  )
}

/** Different orders go in; the engine treats each of them the same way. */
export function SameWayScene() {
  return (
    <Scene h={490}>
      {[0, 1, 2].map(i => (
        <g key={i}>
          <Flow d={`M150 ${108 + i * 136}C196 ${108 + i * 136} 196 245 236 245`} at={0.05 + i * 0.05} wait={i * 0.8} blue={i === 1} />
          <Flow d={`M304 245C344 245 344 ${108 + i * 136} 392 ${108 + i * 136}`} at={0.4 + i * 0.05} wait={0.6 + i * 0.8} blue={i === 1} />
          <Card x={34} y={66 + i * 136} w={118} h={86}>
            <Glyph icon={[ShoppingCart, Store, Package][i] ?? Package} x={36} y={43} size={34} tone={i === 1 ? 'iconBlue' : 'icon'} />
            <Bar x={64} y={30} w={40} h={9} />
            <Bar x={64} y={48} w={28} h={9} tone="blueTint" />
          </Card>
          <Pop x={446} y={108 + i * 136} at={0.6 + i * 0.1}>
            <Card x={-58} y={-46} w={116} h={92}>
              <Glyph icon={PackageCheck} x={58} y={46} size={48} tone={i === 1 ? 'iconBlue' : 'icon'} />
            </Card>
            <Tick x={54} y={-42} at={0.78 + i * 0.06} />
          </Pop>
        </g>
      ))}
      <rect className={styles.dark} x="206" y="160" width="128" height="170" rx="26" />
      <g className={styles.turn}>
        <Glyph icon={Cog} x={270} y={222} size={76} tone="iconLight" />
      </g>
      <Words x={270} y={300} size={17} tone="light" anchor="middle" head>
        Rules
      </Words>
    </Scene>
  )
}

/** Marketplaces, accounts, ERP and couriers all talk to Linnworks through its API. */
export function ConnectScene() {
  const systems = [
    { icon: Store, label: 'Marketplaces', x: 118, y: 108 },
    { icon: Calculator, label: 'Accounting', x: 422, y: 108 },
    { icon: Database, label: 'ERP', x: 118, y: 484 },
    { icon: Truck, label: 'Couriers', x: 422, y: 484 },
  ]
  const lines = ['M118 180C118 250 160 296 206 296', 'M422 180C422 250 380 296 334 296', 'M118 412C118 350 160 304 206 304', 'M422 412C422 350 380 304 334 304']
  return (
    <Scene h={590}>
      {lines.map((d, i) => (
        <Flow key={d} d={d} at={0.1 + i * 0.1} wait={i * 0.8} blue={i % 2 === 1} />
      ))}
      <rect className={styles.dark} x="182" y="222" width="176" height="156" rx="30" />
      <Glyph icon={Layers} x={270} y={272} size={54} tone="iconLight" />
      <Words x={270} y={330} size={19} tone="light" anchor="middle" head>
        Linnworks
      </Words>
      <Words x={270} y={354} size={16} tone="light" anchor="middle">
        API
      </Words>
      {systems.map(({ icon, label, x, y }, i) => (
        <Pop key={label} x={x} y={y} at={0.2 + i * 0.12} sway>
          <Card x={-84} y={-74} w={168} h={148}>
            <Tile icon={icon} x={84} y={58} at={0.25 + i * 0.12} size={72} blue={i % 2 === 1} />
            <Words x={84} y={126} size={17} anchor="middle" head>
              {label}
            </Words>
          </Card>
        </Pop>
      ))}
    </Scene>
  )
}

/** The same order stands in both systems, and nobody typed it twice. */
export function InStepScene() {
  const rows = [
    { icon: ReceiptText, label: 'Order' },
    { icon: Boxes, label: 'Stock' },
    { icon: Truck, label: 'Tracking' },
  ]
  return (
    <Scene h={490}>
      {rows.map((row, i) => (
        <Flow key={row.label} d={`M226 ${166 + i * 88}H314`} at={0.2 + i * 0.14} wait={i * 0.8} blue={i === 1} />
      ))}
      {[30, 306].map((x, side) => (
        <Page key={x} x={x} y={60} w={204} h={350}>
          <Tile icon={side ? Calculator : Workflow} x={36} y={52} at={0} size={36} blue={side === 1} />
          <Words x={64} y={58} size={16.5} head>
            {side ? 'Your system' : 'Linnworks'}
          </Words>
          {rows.map(({ icon, label }, i) => (
            <Row key={label} x={12} y={80 + i * 88} w={180} h={54} icon={icon} label={label} on={side === 0} at={side ? 0.4 + i * 0.14 : undefined} />
          ))}
        </Page>
      ))}
      {[0, 1, 2].map(i => (
        <Tick key={i} x={270} y={166 + i * 88} at={0.6 + i * 0.1} />
      ))}
      <Pop x={270} y={428} at={0.85}>
        <Card x={-104} y={-28} w={208} h={56} rx={28}>
          <Glyph icon={Search} x={36} y={28} size={26} />
          <Words x={60} y={34} size={16}>
            Errors flagged
          </Words>
        </Card>
      </Pop>
    </Scene>
  )
}
