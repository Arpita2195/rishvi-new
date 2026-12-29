import { Boxes, ChartColumn, Code, Database, LayoutGrid, MousePointer2, Package, Printer, Puzzle, ShoppingCart, Store, Tags, Truck, Workflow } from 'lucide-react'
import { Bar, drawingStyles as flat, Page, Tick, Tile } from '@/shared/components/ui/FlatDrawing'
import { AtDesk, Barcode, Card, Desk, Flow, Glyph, Laptop, Parcel, partStyles as styles, Pill, Pop, Scene, Words } from './parts'

// The second drawing of each category page, beside how Rishvi helps.

/** Sales, stock and orders run through one script and become a report. */
export function InsightScene() {
  return (
    <Scene h={410}>
      {[
        { icon: ShoppingCart, label: 'Sales' },
        { icon: Boxes, label: 'Inventory' },
        { icon: Database, label: 'Orders' },
      ].map(({ icon, label }, i) => (
        <g key={label}>
          <Flow d={`M166 ${84 + i * 116}C204 ${84 + i * 116} 196 200 226 200`} at={0.05 + i * 0.06} wait={i * 0.7} blue={i === 1} />
          <Card x={26} y={42 + i * 116} w={142} h={84}>
            <Glyph icon={icon} x={71} y={31} size={32} tone={i === 1 ? 'iconBlue' : 'icon'} />
            <Words x={71} y={69} size={16.5} anchor="middle" head>
              {label}
            </Words>
          </Card>
        </g>
      ))}
      <Flow d="M276 200H316" at={0.35} />
      <Tile icon={Code} x={252} y={200} at={0.3} size={72} />
      <Page x={310} y={62} w={204} h={284}>
        <Words x={18} y={54} size={16.5} head>
          Your report
        </Words>
        {[34, 58, 46, 78].map((h, i) => (
          <rect key={h} className={i % 2 ? flat.blue : flat.violet} x={20 + i * 43} y={154 - h} width="28" height={h} rx="5" data-build="grow" data-at={0.45 + i * 0.08} />
        ))}
        {[0, 1, 2, 3].map(i => (
          <g key={i}>
            <Bar x={20} y={176 + i * 25} w={[92, 72, 104, 80][i] ?? 90} h={9} at={0.6 + i * 0.06} />
            <Bar x={146} y={176 + i * 25} w={38} h={9} tone="blueTint" at={0.62 + i * 0.06} />
          </g>
        ))}
      </Page>
    </Scene>
  )
}

/** The label comes out of the printer and onto the parcel. */
export function LabelPrintScene() {
  return (
    <Scene h={430}>
      <Page x={40} y={30} w={262} h={164}>
        <Words x={18} y={54} size={17} head>
          Open order
        </Words>
        <Bar x={18} y={70} w={150} h={9} />
        <Bar x={18} y={90} w={108} h={9} tone="blueTint" />
        <Pill x={18} y={114} size={16} tone="strong">
          Generate label
        </Pill>
      </Page>
      <Flow d="M302 112C392 112 404 130 404 168" at={0.15} />
      <rect className={flat.frame} x="312" y="172" width="184" height="78" rx="16" />
      <Glyph icon={Printer} x={404} y={212} size={36} tone="iconLight" />
      <g data-build="move" data-y="-56" data-at="0.4" data-span="0.3">
        <rect className={flat.paper} x="334" y="246" width="140" height="118" rx="6" />
        <Bar x={350} y={264} w={78} h={8} />
        <Bar x={350} y={282} w={56} h={8} tone="blueTint" />
        <Barcode x={350} y={304} w={106} h={42} />
      </g>
      <rect className={flat.navy} x="322" y="240" width="164" height="12" rx="6" />
      <Parcel x={56} y={244} scale={2.5} />
      <Pop x={170} y={300} at={0.7}>
        <rect className={flat.white} x="-32" y="-24" width="68" height="50" rx="5" />
        <Barcode x={-22} y={-14} w={48} h={28} />
      </Pop>
      <Tick x={204} y={252} at={0.85} />
      <Desk y={374} w={270} />
      <Flow d="M40 400H270" at={0.6} blue still />
    </Scene>
  )
}

/** One press on the screen and three orders are done. */
export function ButtonScene() {
  return (
    <Scene h={310}>
      <Page x={42} y={26} w={456} h={252}>
        <Words x={22} y={58} size={18} head>
          Open Orders
        </Words>
        <g className={styles.beat}>
          <rect className={flat.violet} x="296" y="36" width="138" height="38" rx="12" />
          <Words x={365} y={61} size={16} tone="light" anchor="middle">
            Run
          </Words>
        </g>
        {[0, 1, 2].map(i => (
          <g key={i}>
            <rect className={styles.row} x="20" y={90 + i * 50} width="414" height="42" rx="10" />
            <Glyph icon={Package} x={46} y={111 + i * 50} tone={i === 1 ? 'iconBlue' : 'icon'} />
            <Bar x={72} y={106 + i * 50} w={[150, 190, 130][i] ?? 150} h={10} />
            <Bar x={300} y={106 + i * 50} w={64} h={10} tone="blueTint" />
            <Tick x={406} y={111 + i * 50} at={0.45 + i * 0.14} />
          </g>
        ))}
      </Page>
      <g data-build="move" data-x="60" data-y="70" data-at="0.05" data-span="0.3">
        <MousePointer2 className={flat.pointer} x={440} y={86} size={42} strokeWidth={1.6} />
      </g>
    </Scene>
  )
}

/** Each channel has its own steps; all of them end in one order list. */
export function OwnWaysScene() {
  return (
    <Scene h={320}>
      {[0, 1, 2].map(i => (
        <g key={i}>
          <Flow d={`M78 ${70 + i * 90}H310C346 ${70 + i * 90} 340 160 372 160`} at={0.05 + i * 0.06} wait={i * 0.8} blue={i === 1} />
          <Tile icon={[Store, ShoppingCart, Tags][i] ?? Store} x={72} y={70 + i * 90} at={i * 0.06} size={66} blue={i === 1} />
          {Array.from({ length: 3 - (i % 2) }, (_, k) => (
            <Pop key={k} x={156 + k * 66} y={70 + i * 90} at={0.25 + k * 0.12}>
              <rect className={flat.paper} x="-24" y="-20" width="48" height="40" rx="10" />
              <Bar x={-13} y={-8} w={26} h={6} tone={i === 1 ? 'blueTint' : 'tint'} />
              <Bar x={-13} y={3} w={18} h={6} />
            </Pop>
          ))}
        </g>
      ))}
      <Card x={370} y={58} w={142} h={206}>
        <Words x={71} y={34} size={16.5} anchor="middle" head>
          Linnworks
        </Words>
        {[0, 1, 2].map(i => (
          <g key={i}>
            <rect className={styles.row} x="14" y={50 + i * 48} width="114" height="38" rx="9" />
            <Bar x={26} y={64 + i * 48} w={50} h={9} tone={i === 1 ? 'blueTint' : 'tint'} />
            <Tick x={106} y={69 + i * 48} at={0.6 + i * 0.1} />
          </g>
        ))}
      </Card>
    </Scene>
  )
}

/** Somebody fits the last block of a custom app into Linnworks. */
export function OwnAppScene() {
  return (
    <Scene h={420}>
      <Page x={150} y={28} w={362} h={248}>
        <Words x={22} y={58} size={18} head>
          Your own app
        </Words>
        {[
          { icon: Workflow, label: 'Orders' },
          { icon: Boxes, label: 'Stock' },
          { icon: LayoutGrid, label: 'Listings' },
        ].map(({ icon, label }, i) => (
          <g key={label} transform={`translate(${22 + (i % 2) * 164} ${76 + Math.floor(i / 2) * 82})`}>
            <rect className={i === 1 ? flat.blueSoft : flat.violetSoft} width="154" height="72" rx="14" />
            <Glyph icon={icon} x={32} y={36} size={30} tone={i === 1 ? 'iconBlue' : 'icon'} />
            <Words x={58} y={42} size={16.5}>
              {label}
            </Words>
          </g>
        ))}
        <rect className={flat.slot} x="186" y="158" width="154" height="72" rx="14" />
        <g data-build="move" data-x="-70" data-y="70" data-at="0.3" data-span="0.4">
          <rect className={flat.violet} x="186" y="158" width="154" height="72" rx="14" />
          <Glyph icon={Puzzle} x={218} y={194} size={30} tone="iconLight" />
          <Words x={244} y={200} size={16.5} tone="light">
            New step
          </Words>
        </g>
      </Page>
      <Tick x={492} y={188} at={0.8} />
      <AtDesk who="sam" x={112} y={378} scale={1.18} />
      <Laptop x={226} y={378} w={110} />
      <Pop x={410} y={336} at={0.6}>
        <Parcel x={-60} y={-32} scale={1.42} />
        <Parcel x={36} y={-5} scale={0.9} blue />
      </Pop>
      <Desk y={378} />
    </Scene>
  )
}

/** Three connected sites under one dashboard, for the width of the page. On phones they stand closer together, with larger letters. */
export function SitesScene() {
  return (
    <>
      <div className={styles.onlyWide}>
        <Sites w={900} gap={320} card={220} tile={56} letters={18} />
      </div>
      <div className={styles.onlyPhone}>
        <Sites w={640} gap={212} card={202} tile={38} letters={17} />
      </div>
    </>
  )
}

function Sites({ w, gap, card, tile, letters }: { w: number; gap: number; card: number; tile: number; letters: number }) {
  const middle = w / 2
  const sites = [
    { icon: Store, name: 'Shop', part: 0.4, x: middle - gap },
    { icon: Boxes, name: 'Warehouse', part: 0.86, x: middle },
    { icon: Truck, name: 'Second site', part: 0.62, x: middle + gap },
  ]
  const line = (x: number) => {
    if (x === middle) return `M${x} 206V84`
    const side = Math.sign(x - middle)
    return `M${x} 206C${x} 96 ${middle + side * (gap - 120)} 72 ${middle + side * 130} 72`
  }
  return (
    <Scene w={w} h={350}>
      {sites.map(({ x }, i) => (
        <Flow key={x} d={line(x)} at={0.1 + i * 0.1} wait={i * 0.8} blue={i === 1} />
      ))}
      <Card x={middle - 140} y={26} w={280} h={96} dark rx={20}>
        <Glyph icon={ChartColumn} x={48} y={48} size={40} tone="iconLight" />
        <Words x={84} y={44} size={19} tone="light" head>
          One dashboard
        </Words>
        <rect className={flat.violet} x="84" y="60" width="150" height="9" rx="4.500" data-build="fill" data-at="0.5" />
      </Card>
      {sites.map(({ icon, name, part, x }, i) => (
        <Pop key={name} x={x} y={256} at={0.2 + i * 0.14}>
          <Card x={-card / 2} y={-56} w={card} h={118}>
            <Tile icon={icon} x={tile / 2 + 14} y={46} at={0.25 + i * 0.14} size={tile} blue={i === 1} />
            <Words x={tile + 26} y={52} size={letters} head>
              {name}
            </Words>
            <rect className={flat.violetSoft} x="18" y="90" width={card - 36} height="11" rx="5.500" />
            <rect className={i === 1 ? flat.blue : flat.violet} x="18" y="90" width={(card - 36) * part} height="11" rx="5.500" data-build="fill" data-at={0.5 + i * 0.12} />
          </Card>
        </Pop>
      ))}
    </Scene>
  )
}

