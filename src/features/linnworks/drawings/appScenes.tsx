import { Bell, Boxes, ClipboardList, Clock, Coffee, FileCode, Globe, Link2, Lock, LockOpen, MapPin, Package, PackageCheck, Pencil, Play, ReceiptText, RefreshCw, ShoppingCart, Store, Truck, Warehouse, Workflow } from 'lucide-react'
import { Bar, drawingStyles as flat, Page, Tick, Tile, Warning } from '@/shared/components/ui/FlatDrawing'
import { AtDesk, Barcode, Bubble, Card, Desk, Flow, Glyph, Laptop, Level, Parcel, partStyles as styles, Pill, Pop, Row, Scene, Words } from './parts'

// What each app does. The names, numbers and texts in the drawings are samples.

/** Orders go to the fulfilment centre; tracking and stock come back. */
export function FulfilmentScene() {
  return (
    <Scene h={630}>
      <Flow d="M150 174V262C150 312 200 300 200 350" at={0.1} />
      <Flow d="M390 350C390 300 402 300 402 176" at={0.4} blue wait={1.5} />
      <Page x={52} y={28} w={436} h={172}>
        <Words x={22} y={56} size={18} head>
          Linnworks
        </Words>
        {[
          { icon: ShoppingCart, label: 'Orders' },
          { icon: Truck, label: 'Tracking' },
          { icon: Boxes, label: 'Stock' },
        ].map(({ icon, label }, i) => (
          <g key={label} transform={`translate(${20 + i * 134} 74)`}>
            <rect className={i ? flat.blueSoft : flat.violetSoft} width="128" height="78" rx="14" />
            <Glyph icon={icon} x={64} y={28} size={30} tone={i ? 'iconBlue' : 'icon'} />
            <Words x={64} y={65} size={16} anchor="middle">
              {label}
            </Words>
          </g>
        ))}
      </Page>
      <Pop x={62} y={240} at={0.25}>
        <Pill x={0} y={0} size={16} tone="strong">
          Send orders
        </Pill>
      </Pop>
      <Pop x={320} y={240} at={0.55}>
        <Pill x={0} y={0} size={16} tone="white">
          Tracking and stock
        </Pill>
      </Pop>
      <path className={flat.frame} d="M52 392L270 322L488 392V590H52Z" />
      <Words x={270} y={388} size={19} tone="light" anchor="middle" head>
        Active Ants
      </Words>
      <rect className={flat.white} x="76" y="410" width="388" height="180" rx="8" />
      {[474, 556].map((y, row) => (
        <g key={y}>
          <rect className={flat.violetTint} x="88" y={y} width="364" height="8" rx="4" />
          {[0, 1, 2, 3, 4].map(i => (
            <g key={i} data-build="pop" data-at={0.2 + (i + row) * 0.07}>
              <Parcel x={96 + i * 72} y={y - 45} scale={0.86} blue={(i + row) % 3 === 1} />
            </g>
          ))}
        </g>
      ))}
      <Desk y={588} />
    </Scene>
  )
}

/** The buyer follows the parcel on the phone. */
export function FollowScene() {
  return (
    <Scene h={440}>
      <rect className={flat.frame} x="60" y="26" width="196" height="388" rx="30" />
      <rect className={flat.white} x="70" y="38" width="176" height="364" rx="22" />
      <Words x={158} y={78} size={18} anchor="middle" head>
        Your order
      </Words>
      <path className={flat.track} d="M100 124V336" />
      <path className={flat.curve} d="M100 124V336" pathLength={1} data-build="draw" data-at="0.1" data-span="0.6" />
      {['Received', 'Packed', 'Shipped', 'Delivered'].map((name, i) => (
        <g key={name}>
          <Tick x={100} y={124 + i * 71} at={0.15 + i * 0.17} />
          <Words x={124} y={130 + i * 71} size={16.5}>
            {name}
          </Words>
        </g>
      ))}
      <Flow d="M256 220C312 220 318 150 356 150" at={0.3} blue />
      <Pop x={426} y={130} at={0.4} sway>
        <Card x={-80} y={-62} w={160} h={124}>
          <Tile icon={Bell} x={80} y={46} at={0.45} size={58} blue />
          <Words x={80} y={104} size={16.5} anchor="middle" head>
            On its way
          </Words>
        </Card>
      </Pop>
      <Parcel x={330} y={268} scale={2.3} />
      <Tick x={464} y={272} at={0.8} />
      <Desk x={288} y={388} w={236} />
    </Scene>
  )
}

/** A buyer's wish is taken out of the order's XML and saved as an external note. */
export function XmlToNoteScene() {
  return (
    <Scene h={900}>
      <Flow d="M270 130V204" at={0.05} />
      <Flow d="M270 384V436" at={0.25} blue wait={0.6} />
      <Flow d="M270 492V538" at={0.4} wait={1.2} />
      <Flow d="M270 694V738" at={0.6} blue wait={1.8} />
      <Card x={80} y={28} w={380} h={106}>
        <Tile icon={ShoppingCart} x={52} y={53} at={0} size={62} />
        <Words x={100} y={46} size={18} head>
          Open order
        </Words>
        <Pill x={100} y={60} size={15.5} tone="blue">
          Source: Amazon
        </Pill>
      </Card>
      <Card x={60} y={202} w={420} h={186} dark rx={18}>
        <Glyph icon={FileCode} x={36} y={36} size={26} tone="iconLight" />
        <Words x={58} y={42} size={17} tone="light" head>
          Order XML
        </Words>
        {[
          [28, 160, 90],
          [52, 104, 172],
          [52, 220, 60],
          [28, 120, 0],
        ].map(([x = 0, a = 0, b = 0], i) => (
          <g key={i}>
            <rect className={flat.violet} x={x} y={66 + i * 28} width={a} height="11" rx="5.500" data-build="fill" data-at={0.12 + i * 0.05} />
            {b > 0 && <rect className={flat.blue} x={x + a + 12} y={66 + i * 28} width={b} height="11" rx="5.500" data-build="fill" data-at={0.16 + i * 0.05} />}
          </g>
        ))}
      </Card>
      <Pop x={270} y={464} at={0.35}>
        <Card x={-150} y={-30} w={300} h={60} rx={30}>
          <Glyph icon={Link2} x={40} y={30} size={28} />
          <Words x={68} y={36} size={17}>
            Link to the details
          </Words>
        </Card>
      </Pop>
      <Card x={60} y={536} w={420} h={162}>
        {[
          ['Name', 'Sample'],
          ['Date', '01 / 01'],
          ['Age', '30'],
        ].map(([label = '', value = ''], i) => (
          <Row key={label} x={16} y={12 + i * 47} w={388} h={42} label={label} at={0.45 + i * 0.07}>
            <Words x={368} y={27} size={16} tone="violet" anchor="end">
              {value}
            </Words>
          </Row>
        ))}
      </Card>
      <Pop x={270} y={802} at={0.72}>
        <Card x={-190} y={-66} w={380} h={132}>
          <Tile icon={ClipboardList} x={54} y={50} at={0.75} size={62} blue />
          <Words x={104} y={42} size={18} head>
            Order note
          </Words>
          <Bar x={104} y={58} w={210} h={10} />
          <Bar x={104} y={78} w={150} h={10} />
          <Pill x={104} y={95} size={14.5} tone="strong">
            External
          </Pill>
        </Card>
      </Pop>
      <Tick x={456} y={738} at={0.9} />
    </Scene>
  )
}

/** The rule finds the internal notes of an order and opens them to everyone. */
export function OpenNotesScene() {
  return (
    <Scene h={680}>
      <Flow d="M270 104V170" at={0} />
      <Flow d="M270 344V430" at={0.35} blue wait={1} />
      <Card x={130} y={34} w={280} h={78} dark rx={20}>
        <Glyph icon={Workflow} x={44} y={39} size={34} tone="iconLight" />
        <Words x={78} y={45} size={19} tone="light" head>
          Rules Engine
        </Words>
      </Card>
      {[0, 1].map(side => (
        <Page key={side} x={52} y={168 + side * 260} w={436} h={184}>
          <Words x={22} y={58} size={18} head>
            Order notes
          </Words>
          {[0, 1].map(i => (
            <Row key={i} x={18} y={74 + i * 50} w={400} h={42} icon={side ? LockOpen : Lock} label={side ? 'External' : 'Internal'} on={side === 1} at={side ? 0.55 + i * 0.16 : undefined}>
              <Bar x={140} y={16} w={[170, 130][i] ?? 150} h={10} />
            </Row>
          ))}
        </Page>
      ))}
      {[0, 1].map(i => (
        <Tick key={i} x={444} y={523 + i * 50} at={0.7 + i * 0.12} />
      ))}
      <Pop x={400} y={390} at={0.45} sway>
        <Pill x={0} y={0} size={17} tone="white">
          Updated
        </Pill>
      </Pop>
    </Scene>
  )
}

/** Somebody scans a shelf, and the number on the dashboard follows. */
export function ScanScene() {
  return (
    <Scene h={490}>
      <rect className={flat.frame} x="268" y="34" width="14" height="410" rx="4" />
      <rect className={flat.frame} x="500" y="34" width="14" height="410" rx="4" />
      {[150, 274, 398].map((y, row) => (
        <g key={y}>
          <rect className={flat.desk} x="260" y={y} width="262" height="13" rx="5" />
          {[0, 1, 2].map(i => (
            <Parcel key={i} x={290 + i * 70} y={y - 54} scale={1.04} blue={(i + row) % 3 === 1} />
          ))}
        </g>
      ))}
      <Card x={34} y={34} w={196} h={150}>
        <Words x={18} y={36} size={17} head>
          Inventory
        </Words>
        {[0.8, 0.5, 0.68].map((part, i) => (
          <Level key={part} x={18} y={58 + i * 28} w={160} part={part} blue={i === 1} at={0.4 + i * 0.12} />
        ))}
      </Card>
      <Flow d="M132 246V184" at={0.35} />
      <AtDesk who="noah" x={128} y={444} scale={1.4} />
      <g className={styles.glow}>
        <path className={flat.blue} d="M246 330L382 258V386Z" opacity="0.3" />
      </g>
      <rect className={flat.frame} x="204" y="296" width="42" height="72" rx="9" />
      <rect className={flat.blueTint} x="210" y="304" width="30" height="42" rx="4" />
      <Tick x={398} y={226} at={0.75} />
      <Desk y={440} />
    </Scene>
  )
}

/** Rishvi and a client talk, across time zones, and the work gets done the same day. */
export function CloseContactScene() {
  return (
    <Scene h={840}>
      <Flow d="M270 236V612" at={0.1} span={0.6} />
      <Pop x={270} y={138} at={0}>
        <circle className={flat.violet} r="94" />
        <g className={styles.turn}>
          <Glyph icon={Globe} x={0} y={0} size={126} tone="iconLight" />
        </g>
      </Pop>
      {[-168, 168].map((x, i) => (
        <Pop key={x} x={270 + x} y={118} at={0.15 + i * 0.1} sway>
          <Card x={-56} y={-56} w={112} h={112} rx={26}>
            <Glyph icon={Clock} x={56} y={56} size={60} tone={i ? 'iconBlue' : 'icon'} />
          </Card>
        </Pop>
      ))}
      <Bubble x={206} y={278} w={290} at={0.3} lines={['Could you look at this', 'fix for us?']} />
      <Bubble x={44} y={366} w={272} at={0.45} answer lines={['Yes, we are on it.']} />
      <Bubble x={44} y={432} w={330} h={116} at={0.6} answer>
        {['Understood', 'Fixed and tested'].map((name, i) => (
          <g key={name}>
            <Tick x={34} y={35 + i * 46} at={0.65 + i * 0.12} />
            <Words x={60} y={41 + i * 46} size={17}>
              {name}
            </Words>
          </g>
        ))}
      </Bubble>
      <AtDesk who="maya" x={136} y={796} scale={1.5} />
      <AtDesk who="sam" x={404} y={796} scale={1.5} />
      <Laptop x={270} y={796} w={128} />
      <Desk y={796} />
    </Scene>
  )
}

/** The till and Linnworks keep the same stock. */
export function TillScene() {
  return (
    <Scene h={560}>
      <Card x={34} y={34} w={214} h={176}>
        <Tile icon={Warehouse} x={44} y={44} at={0} size={50} blue />
        <Words x={80} y={50} size={17} head>
          Linnworks
        </Words>
        {[0.84, 0.52, 0.7].map((part, i) => (
          <Level key={part} x={20} y={86 + i * 28} w={174} part={part} blue={i === 1} at={0.25 + i * 0.1} />
        ))}
      </Card>
      <Flow d="M248 90C330 90 356 110 356 166" at={0.1} />
      <Flow d="M316 236C230 280 140 280 140 210" at={0.3} blue wait={1.6} />
      <Pop x={420} y={84} at={0.3} sway>
        <Card x={-58} y={-46} w={116} h={92}>
          <g className={styles.turn}>
            <Glyph icon={RefreshCw} x={58} y={46} size={48} tone="iconBlue" />
          </g>
        </Card>
      </Pop>
      <rect className={flat.frame} x="272" y="164" width="236" height="176" rx="18" />
      <rect className={flat.white} x="284" y="176" width="212" height="152" rx="9" />
      {[0, 1, 2, 3, 4, 5].map(i => (
        <g key={i}>
          <rect className={i % 3 === 1 ? flat.blueSoft : flat.violetSoft} x={294 + (i % 3) * 44} y={188 + Math.floor(i / 3) * 66} width="38" height="58" rx="7" />
          <Glyph icon={i % 2 ? Coffee : Package} x={313 + (i % 3) * 44} y={217 + Math.floor(i / 3) * 66} size={22} tone={i % 3 === 1 ? 'iconBlue' : 'icon'} />
        </g>
      ))}
      <Bar x={432} y={194} w={52} h={8} />
      <Bar x={432} y={212} w={40} h={8} tone="blueTint" />
      <rect className={flat.violet} x="430" y="286" width="56" height="30" rx="8" />
      <path className={flat.markTick} d="M449 301L456 308L469 294" />
      <path className={flat.frame} d="M362 340H418L432 398H348Z" />
      <AtDesk who="lena" x={138} y={512} scale={1.5} />
      <rect className={flat.violetDark} x="252" y="396" width="272" height="116" rx="12" />
      <rect className={flat.violet} x="244" y="388" width="280" height="18" rx="9" />
      <Glyph icon={Store} x={388} y={458} size={50} tone="iconLight" />
      <Pop x={278} y={352} at={0.6}>
        <g data-build="move" data-y="24" data-at="0.6" data-span="0.2">
          <Glyph icon={ReceiptText} x={0} y={0} size={44} />
        </g>
      </Pop>
      <Desk y={510} />
    </Scene>
  )
}

/** A buyer's own words travel from the order onto the product. */
export function PersonalScene() {
  return (
    <Scene h={600}>
      <Card x={44} y={36} w={280} h={208}>
        <Words x={20} y={40} size={18} head>
          Custom order
        </Words>
        <Row x={16} y={58} w={248} h={56} icon={Pencil} label="Text: Hello" on />
        <Row x={16} y={126} w={248} h={56} icon={Coffee} label="Product: Mug" />
      </Card>
      <Pop x={426} y={120} at={0.2} sway>
        <Card x={-74} y={-60} w={148} h={120} dark rx={20}>
          <Glyph icon={FileCode} x={74} y={44} size={46} tone="iconLight" />
          <Words x={74} y={96} size={17} tone="light" anchor="middle" head>
            XML read
          </Words>
        </Card>
      </Pop>
      <Flow d="M324 140H352" at={0.1} still />
      <Flow d="M426 180C426 262 296 232 270 306" at={0.3} />
      <g data-build="pop" data-at="0.4" data-span="0.2">
        <path className={flat.outline} d="M352 368H384A48 48 0 0 1 384 464H350" style={{ strokeWidth: 20, stroke: '#fff' }} />
        <path className={flat.white} d="M182 318H360V492A30 30 0 0 1 330 522H212A30 30 0 0 1 182 492Z" />
        <rect className={flat.violet} x="182" y="318" width="178" height="24" />
      </g>
      <Pop x={271} y={440} at={0.65}>
        <Words x={0} y={0} size={40} tone="violet" anchor="middle" head>
          Hello
        </Words>
      </Pop>
      <Tick x={360} y={318} at={0.85} />
      <Pop x={92} y={420} at={0.7}>
        <Card x={-52} y={-48} w={104} h={96}>
          <Glyph icon={ClipboardList} x={52} y={34} size={36} tone="iconBlue" />
          <Words x={52} y={80} size={16} anchor="middle">
            Note
          </Words>
        </Card>
      </Pop>
      <Parcel x={418} y={452} scale={1.34} blue />
      <Desk y={522} />
    </Scene>
  )
}

/** The packer reads the note and packs the right thing. */
export function PackRightScene() {
  return (
    <Scene h={440}>
      <Page x={44} y={14} w={260} h={186}>
        <Words x={20} y={56} size={17} head>
          Order note
        </Words>
        <Row x={16} y={72} w={228} h={46} icon={Pencil} label="Text: Hello" on />
        <Row x={16} y={126} w={228} h={46} icon={Coffee} label="Mug" />
      </Page>
      <Flow d="M304 122C380 122 404 150 404 214" at={0.2} />
      <Pop x={404} y={258} at={0.35}>
        <path className={flat.outline} d="M34 -18H46A17 17 0 0 1 46 18H34" style={{ strokeWidth: 9, stroke: '#fff' }} />
        <path className={flat.white} d="M-36 -36H36V28A12 12 0 0 1 24 40H-24A12 12 0 0 1 -36 28Z" />
        <Words x={0} y={8} size={18} tone="violet" anchor="middle" head>
          Hello
        </Words>
      </Pop>
      <path className={flat.violetTint} d="M316 292H492V396H316Z" />
      <path className={flat.violet} d="M316 292L280 314L294 332L316 316ZM492 292L528 314L514 332L492 316Z" />
      <rect className={flat.violet} x="316" y="286" width="176" height="12" rx="4" />
      <rect className={flat.white} x="338" y="330" width="64" height="38" rx="5" />
      <Tick x={492} y={346} at={0.75} />
      <AtDesk who="maya" x={142} y={398} scale={1.08} />
      <Desk y={396} />
    </Scene>
  )
}

/** Characters a courier can't read are changed before the label is printed. */
export function CleanAddressScene() {
  const lines = [
    { before: 'Señor Sample', after: 'Senor Sample' },
    { before: 'Unit 5 © Park', after: 'Unit 5 Park' },
    { before: 'Example/Town', after: 'Example Town' },
  ]
  return (
    <Scene h={600}>
      <Card x={50} y={32} w={440} h={222}>
        <Words x={22} y={40} size={18} head>
          Address in the order
        </Words>
        {lines.map(({ before }, i) => (
          <g key={before}>
            <Row x={18} y={56 + i * 52} w={404} h={44} icon={MapPin} label={before} />
            <Warning x={396} y={78 + i * 52} at={0.05 + i * 0.05} />
          </g>
        ))}
      </Card>
      <Flow d="M270 254V346" at={0.2} />
      <Pop x={270} y={300} at={0.25}>
        <rect className={styles.dark} x="-78" y="-26" width="156" height="52" rx="26" />
        <Words x={0} y={6} size={18} tone="light" anchor="middle" head>
          ñ → n
        </Words>
      </Pop>
      <Card x={50} y={346} w={440} h={222}>
        <Words x={22} y={40} size={18} head>
          Address on the label
        </Words>
        {lines.map(({ after }, i) => (
          <g key={after}>
            <Row x={18} y={56 + i * 52} w={404} h={44} icon={MapPin} label={after} on at={0.45 + i * 0.12} />
            <Tick x={396} y={78 + i * 52} at={0.6 + i * 0.12} />
          </g>
        ))}
      </Card>
    </Scene>
  )
}

/** Labels are printed without a stop, and the parcels leave. */
export function LabelsRunScene() {
  return (
    <Scene h={440}>
      <rect className={flat.frame} x="130" y="40" width="280" height="86" rx="20" />
      <circle className={flat.violet} cx="168" cy="83" r="11" />
      <rect className={flat.violetDark} x="200" y="74" width="180" height="18" rx="9" />
      <g data-build="move" data-y="-80" data-at="0.15" data-span="0.4">
        <rect className={flat.paper} x="172" y="118" width="196" height="152" rx="8" />
        <Bar x={192} y={142} w={112} h={10} />
        <Bar x={192} y={164} w={140} h={10} />
        <Bar x={192} y={186} w={84} h={10} tone="blueTint" />
        <Barcode x={192} y={210} w={154} h={42} />
      </g>
      <rect className={flat.navy} x="150" y="112" width="240" height="14" rx="7" />
      <Tick x={368} y={148} at={0.6} />
      <rect className={flat.frame} x="26" y="372" width="488" height="24" rx="12" />
      {[60, 144, 228, 312, 396, 480].map(x => (
        <circle key={x} className={flat.violetTint} cx={x} cy="384" r="6" />
      ))}
      {[44, 176, 308].map((x, i) => (
        <g key={x} data-build="move" data-x="-70" data-at={0.35 + i * 0.1} data-span="0.4">
          <Parcel x={x} y={294} scale={1.5} blue={i === 1} />
        </g>
      ))}
      <Tile icon={Truck} x={464} y={326} at={0.6} size={84} blue />
    </Scene>
  )
}

/** One click, and the chosen macro has worked through the orders. */
export function OneClickScene() {
  return (
    <Scene h={440}>
      <Page x={176} y={28} w={336} h={258}>
        <Words x={20} y={56} size={17} head>
          Choose a macro
        </Words>
        {['Print labels', 'Adjust discount', 'Fix address'].map((label, i) => (
          <Row key={label} x={18} y={72 + i * 56} w={300} h={48} icon={Workflow} label={label} on={i === 1}>
            {i === 1 && (
              <g className={styles.beat}>
                <circle className={flat.violet} cx="270" cy="24" r="17" />
                <Glyph icon={Play} x={271} y={24} size={17} tone="iconLight" />
              </g>
            )}
          </Row>
        ))}
      </Page>
      <Flow d="M446 176C528 200 500 300 446 322" at={0.3} blue still />
      <Pop x={390} y={344} at={0.5}>
        <Card x={-94} y={-34} w={188} h={66} rx={18}>
          <Glyph icon={PackageCheck} x={36} y={33} size={32} />
          <Words x={64} y={39} size={16.5}>
            Orders done
          </Words>
        </Card>
      </Pop>
      <Tick x={482} y={314} at={0.7} />
      <AtDesk who="lena" x={118} y={398} scale={1.28} />
      <Laptop x={232} y={398} w={112} />
      <Desk y={396} />
    </Scene>
  )
}

/** The old name is swapped for the new one, straight in the list. */
export function NewNameScene() {
  return (
    <Scene h={440}>
      <Flow d="M496 179H508Q520 179 520 191V338Q520 350 508 350H462" at={0.15} />
      <Page x={40} y={28} w={460} h={264}>
        <Words x={22} y={58} size={18} head>
          Inventory
        </Words>
        {['SKU-001', 'SKU-002', 'SKU-003'].map((label, i) => (
          <Row key={label} x={20} y={76 + i * 58} w={420} h={50} icon={Package} label={label} on={i === 1}>
            <Bar x={136} y={20} w={[120, 0, 96][i] ?? 100} h={10} />
            {i === 1 && <Glyph icon={Pencil} x={150} y={25} size={22} />}
            <Bar x={336} y={20} w={56} h={10} tone="blueTint" />
          </Row>
        ))}
      </Page>
      <Pop x={270} y={350} at={0.3}>
        <Card x={-196} y={-52} w={392} h={106} rx={18}>
          <Words x={24} y={36} size={16} tone="soft">
            New SKU name
          </Words>
          <rect className={styles.rowOn} x="22" y="48" width="226" height="42" rx="10" />
          <Words x={40} y={75} size={17.5}>
            BLUE-MUG-01
          </Words>
          <rect className={styles.cursor} x="166" y="58" width="3" height="22" />
          <rect className={flat.violet} x="264" y="48" width="106" height="42" rx="12" />
          <Words x={317} y={75} size={17} tone="light" anchor="middle">
            Save
          </Words>
        </Card>
      </Pop>
      <Tick x={464} y={300} at={0.75} />
    </Scene>
  )
}

/** The van drives its planned round, stop after stop. */
export function RoundScene() {
  const d = 'M96 344C40 268 104 214 188 226S300 292 366 246S468 146 400 96S246 76 176 112'
  const stops = [
    [96, 344],
    [188, 226],
    [366, 246],
    [400, 96],
  ]
  return (
    <Scene h={440}>
      <Flow d={d} at={0} span={0.7} />
      {stops.map(([x = 0, y = 0], i) => (
        <g key={x} data-build="pop" data-at={0.1 + i * 0.18}>
          <MapPin className={flat.iconLight} x={x - 26} y={y - 48} size={52} strokeWidth={1.6} style={{ fill: i % 2 ? 'var(--blue)' : 'var(--violet)' }} />
        </g>
      ))}
      <Tile icon={Truck} x={148} y={112} at={0.75} size={96} blue />
      <Pop x={404} y={352} at={0.5} sway>
        <Card x={-108} y={-50} w={216} h={104}>
          <Words x={20} y={36} size={17} head>
            Today&apos;s round
          </Words>
          {[0, 1].map(i => (
            <g key={i}>
              <Bar x={20} y={54 + i * 22} w={[128, 96][i] ?? 100} h={9} tone={i ? 'blueTint' : 'tint'} />
              <circle className={flat.violet} cx="190" cy={58 + i * 22} r="6" />
            </g>
          ))}
        </Card>
      </Pop>
      <Pop x={236} y={362} at={0.6}>
        <Parcel x={-40} y={-32} scale={1.3} />
      </Pop>
    </Scene>
  )
}
