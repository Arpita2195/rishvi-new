import { BadgePercent, AppWindow, Boxes, Eye, House, MapPin, MessageSquareText, MousePointer2, Package, PackageCheck, Printer, ScanBarcode, ShoppingCart, SlidersHorizontal, StickyNote, Truck, Zap } from 'lucide-react'
import type { ReactNode } from 'react'
import { Bar, Canvas, drawingStyles as styles, Page, ShopFront, Tick, Tile } from '@/shared/components/ui/FlatDrawing'

// The small drawings on the service cards of the main Linnworks page, in the order of the cards.

const Small = (props: { children: ReactNode }) => <Canvas w={300} h={140} {...props} />

/** A cardboard box, 40 wide and 34 high. */
function Parcel({ x, y, blue }: { x: number; y: number; blue?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect className={blue ? styles.blueTint : styles.violetTint} width="40" height="34" rx="5" />
      <rect className={blue ? styles.blue : styles.violet} x="15" width="10" height="13" />
    </g>
  )
}

/** A phone. Its content starts 14 below the top. */
function Phone({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect className={styles.frame} width={w} height={h} rx="13" />
      <rect className={styles.white} x="5" y="5" width={w - 10} height={h - 10} rx="9" />
      <rect className={styles.navy} x={w / 2 - 10} y="8" width="20" height="4" rx="2" />
      {children}
    </g>
  )
}

/** An order comes in, the rule runs, the order is ready. */
export function MacrosScene() {
  return (
    <Small>
      <path className={styles.track} d="M52 70H248" />
      <path className={styles.curve} d="M52 70H248" pathLength={1} data-build="draw" data-at="0" data-span="0.6" />
      <Tile icon={ShoppingCart} x={52} y={70} at={0} size={58} blue />
      <Tile icon={Zap} x={150} y={70} at={0.15} size={78} />
      <Tile icon={PackageCheck} x={248} y={70} at={0.35} size={58} blue />
      <Tick x={274} y={44} at={0.65} />
    </Small>
  )
}

/** A script and the report it gives. */
export function ScriptsScene() {
  return (
    <Small>
      <rect className={styles.navy} x="24" y="12" width="150" height="112" rx="13" />
      {[[40, 50, 'violet'], [52, 78, 'blueTint'], [52, 58, 'tint'], [52, 88, 'blue'], [40, 34, 'violet']].map(([x, w, tone], i) => (
        <Bar key={i} x={Number(x)} y={30 + i * 17} w={Number(w)} h={8} tone={tone as 'violet'} at={i * 0.08} />
      ))}
      <rect className={styles.paper} x="148" y="34" width="128" height="96" rx="12" />
      {[24, 40, 32, 56].map((h, i) => (
        <rect key={h} className={i % 2 ? styles.blue : styles.violet} x={166 + i * 25} y={118 - h} width="17" height={h} rx="4" data-build="grow" data-at={0.35 + i * 0.1} data-span="0.3" />
      ))}
    </Small>
  )
}

/** The label is printed and the parcel leaves. */
export function ShippingScene() {
  return (
    <Small>
      <rect className={styles.paper} x="40" y="8" width="78" height="66" rx="8" />
      <Bar x={52} y={20} w={42} tone="navy" />
      {[0, 7, 12, 21, 26, 35, 42, 47].map((x, i) => (
        <rect key={x} className={styles.navy} x={52 + x} y="36" width={i % 3 ? 3 : 5} height="24" />
      ))}
      <Tile icon={Printer} x={79} y={94} at={0} size={64} />
      <path className={styles.plotLine} d="M118 94H180" />
      <Tile icon={Truck} x={222} y={84} at={0.25} size={82} blue />
      <Tick x={260} y={46} at={0.6} />
    </Small>
  )
}

/** A button on the screen that does the work. */
export function OnScreenScene() {
  return (
    <Small>
      <Page x={34} y={10} w={232} h={120}>
        {[34, 54, 74, 94].map((y, i) => (
          <g key={y}>
            <rect className={i === 1 ? styles.violetSoft : styles.light} x="12" y={y - 5} width="124" height="17" rx="5" />
            <Bar x={20} y={y} w={[70, 92, 58, 80][i] ?? 0} tone={i === 1 ? 'violet' : 'tint'} />
          </g>
        ))}
        <Bar x={150} y={46} w={68} h={26} tone="violet" />
        <Bar x={164} y={55} w={40} h={8} tone="white" />
        <Bar x={150} y={82} w={68} h={20} tone="soft" />
      </Page>
      <g data-build="move" data-x="34" data-y="26" data-at="0.1" data-span="0.5">
        <MousePointer2 className={styles.pointer} x="226" y="72" size={36} strokeWidth={1.6} />
      </g>
    </Small>
  )
}

/** Several shops, one stock. */
export function ChannelsScene() {
  return (
    <Small>
      <path className={styles.track} d="M84 70H216" />
      <path className={styles.curve} d="M150 70H84" pathLength={1} data-build="draw" data-at="0.1" data-span="0.5" />
      <path className={styles.curveBlue} d="M150 70H216" pathLength={1} data-build="draw" data-at="0.1" data-span="0.5" />
      <ShopFront x={12} y={35} scale={0.76} />
      <ShopFront x={204} y={35} scale={0.76} blue />
      <Tile icon={Boxes} x={150} y={70} at={0} size={68} />
    </Small>
  )
}

/** The system with a part of its own. */
export function AppsScene() {
  return (
    <Small>
      <Page x={34} y={10} w={232} h={120}>
        {Array.from({ length: 6 }, (_, i) => (
          <rect key={i} className={i % 2 ? styles.blueSoft : styles.violetSoft} x={14 + (i % 3) * 44} y={34 + Math.floor(i / 3) * 42} width="36" height="34" rx="9" />
        ))}
        <rect className={styles.slot} x="152" y="34" width="66" height="76" rx="12" />
      </Page>
      <Tile icon={SlidersHorizontal} x={219} y={82} at={0.2} size={60} />
      <Tile icon={AppWindow} x={66} y={61} at={0.1} size={34} blue />
    </Small>
  )
}

/** Stock on the shelf, counted with a phone. */
export function StockScene() {
  return (
    <Small>
      <Parcel x={36} y={24} />
      <Parcel x={82} y={24} blue />
      <Parcel x={128} y={24} />
      <Parcel x={36} y={84} blue />
      <Parcel x={82} y={84} />
      {[58, 118].map(y => (
        <rect key={y} className={styles.navy} x="20" y={y} width="162" height="7" rx="3.500" />
      ))}
      <path className={styles.connection} d="M26 12V132M176 12V132" />
      <Phone x={200} y={8} w={72} h={124}>
        <Tile icon={ScanBarcode} x={36} y={50} at={0.15} size={46} />
        <Bar x={16} y={84} w={40} h={8} tone="blue" at={0.4} />
        <Bar x={16} y={99} w={28} h={8} tone="tint" />
      </Phone>
      <Tick x={272} y={22} at={0.65} />
    </Small>
  )
}

/** All places in one view, with stock in step with sales. */
export function InventoryScene() {
  return (
    <Small>
      <Page x={24} y={10} w={196} h={120}>
        {[28, 40, 34, 54, 66].map((h, i) => (
          <rect key={h} className={i % 2 ? styles.blueTint : styles.violetTint} x={18 + i * 34} y={108 - h} width="22" height={h} rx="5" data-build="grow" data-at={i * 0.08} data-span="0.3" />
        ))}
        <path className={styles.curve} d="M22 76L64 62L98 68L132 44L172 32" pathLength={1} data-build="draw" data-at="0.3" data-span="0.5" />
      </Page>
      <Tile icon={Boxes} x={232} y={52} at={0.15} size={62} />
      <Tile icon={Package} x={250} y={104} at={0.35} size={44} blue />
    </Small>
  )
}

/** The figures of the day on a phone. */
export function InsightsScene() {
  return (
    <Small>
      <Phone x={112} y={6} w={78} h={128}>
        <Bar x={14} y={22} w={30} h={8} tone="navy" />
        <path className={styles.curve} d="M14 62L28 50L40 55L52 40L64 34" pathLength={1} data-build="draw" data-at="0.1" data-span="0.5" />
        {[18, 28, 22, 36].map((h, i) => (
          <rect key={h} className={i % 2 ? styles.blue : styles.violet} x={14 + i * 13} y={114 - h} width="9" height={h} rx="2.500" data-build="grow" data-at={0.2 + i * 0.1} data-span="0.3" />
        ))}
      </Phone>
      <rect className={styles.paper} x="20" y="34" width="78" height="72" rx="12" />
      <Bar x={32} y={48} w={34} tone="tint" />
      <Bar x={32} y={64} w={52} h={13} tone="violet" />
      <Bar x={32} y={87} w={42} tone="blueTint" />
      <Tile icon={Eye} x={240} y={70} at={0.2} size={68} blue />
    </Small>
  )
}

/** From the warehouse to the door. */
export function DeliveryScene() {
  return (
    <Small>
      <path className={styles.dashes} d="M52 96C92 96 88 48 150 48S208 96 248 96" />
      <Tile icon={Package} x={52} y={88} at={0} size={58} />
      <Tile icon={Truck} x={150} y={54} at={0.2} size={72} blue />
      <Tile icon={House} x={248} y={88} at={0.4} size={58} />
      <g data-build="move" data-y="-16" data-at="0.4" data-span="0.4">
        <MapPin className={styles.icon} x="232" y="20" size={32} strokeWidth={2.2} />
      </g>
    </Small>
  )
}

/** A note from the shop becomes a note that everybody reads. */
export function NotesScene() {
  return (
    <Small>
      {[24, 178].map((x, i) => (
        <g key={x}>
          <rect className={styles.paper} x={x} y="18" width="98" height="104" rx="12" />
          <Bar x={x + 16} y={74} w={66} tone={i ? 'blueTint' : 'tint'} />
          <Bar x={x + 16} y={88} w={50} tone={i ? 'blueTint' : 'tint'} />
          <Bar x={x + 16} y={102} w={58} tone={i ? 'blueTint' : 'tint'} />
        </g>
      ))}
      <Tile icon={MessageSquareText} x={60} y={48} at={0} size={36} />
      <Tile icon={StickyNote} x={214} y={48} at={0.3} size={36} blue />
      <path className={styles.connection} d="M132 70H164M155 61L165 70L155 79" />
      <Tick x={276} y={22} at={0.6} />
    </Small>
  )
}

/** The old discount goes, and a smaller one is saved with the order. */
export function DiscountScene() {
  return (
    <Small>
      <path className={styles.track} d="M92 70H204" />
      <path className={styles.curve} d="M92 70H204" pathLength={1} data-build="draw" data-at="0.1" data-span="0.5" />
      <Tile icon={BadgePercent} x={64} y={70} at={0} size={78} />
      <rect className={styles.paper} x="176" y="16" width="104" height="108" rx="14" />
      <Bar x={192} y={36} w={56} tone="navy" />
      <Bar x={192} y={60} w={72} h={9} at={0.4} />
      <Bar x={192} y={80} w={50} h={9} tone="violet" at={0.5} />
      <Bar x={192} y={100} w={28} h={9} tone="blue" at={0.6} />
      <Tick x={278} y={18} at={0.75} />
    </Small>
  )
}
