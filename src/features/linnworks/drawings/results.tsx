import {
  Archive,
  ArrowRight,
  Barcode as BarcodeIcon,
  Box,
  CalendarDays,
  Clock,
  CreditCard,
  Database,
  Disc3,
  FileText,
  FolderDown,
  Hash,
  Layers,
  Link2,
  ListChecks,
  Mail,
  MapPin,
  Package,
  PanelsTopLeft,
  Percent,
  Phone,
  Printer,
  Shirt,
  ShoppingBag,
  ShoppingCart,
  StickyNote,
  Store,
  Tag,
  Truck,
  Unlink,
  Warehouse,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { Bar, drawingStyles as flat, Tick, Tile, Warning } from '@/shared/components/ui/FlatDrawing'
import { cx } from '@/shared/lib/cx'
import { Barcode, Card, Flow, Glyph, Level, Parcel, partStyles as styles, Pill, Pop, Scene, Words } from './parts'

// The result each macro, script and integration gives, drawn at the foot of the card at the top of its page.
// Names and numbers are samples. `before` and `after` take turns while the drawing is on screen.

function Result({ h = 150, children }: { h?: number; children: ReactNode }) {
  return (
    <Scene w={400} h={h} bare>
      {children}
    </Scene>
  )
}

const Before = ({ children }: { children: ReactNode }) => <g className={styles.before}>{children}</g>
const After = ({ children }: { children: ReactNode }) => <g className={styles.after}>{children}</g>

/** A field of the order whose value changes. */
function Field({ y, icon, label, from, to }: { y: number; icon: LucideIcon; label: string; from?: string; to: string }) {
  return (
    <Card x={14} y={y} w={372} h={56} rx={12}>
      <Glyph icon={icon} x={30} y={28} size={24} />
      <Words x={54} y={34} size={16}>
        {label}
      </Words>
      <Before>
        {from ? (
          <Pill x={320} y={14} size={15.5} tone="blue" end>
            {from}
          </Pill>
        ) : (
          <>
            <rect className={flat.slot} x="170" y="13" width="150" height="30" rx="9" />
            <Warning x={346} y={28} at={0} />
          </>
        )}
      </Before>
      <After>
        <Pill x={320} y={14} size={15.5} tone="strong" end>
          {to}
        </Pill>
        <Tick x={346} y={28} at={0} />
      </After>
    </Card>
  )
}

/** Something on the left becomes something on the right. */
function Turn({ left, right, from, to, middle = ArrowRight }: { left: LucideIcon; right: LucideIcon; from: string; to: string; middle?: LucideIcon }) {
  return (
    <Result>
      <Flow d="M120 62H280" at={0.1} />
      {[left, right].map((icon, i) => (
        <g key={i}>
          <Tile icon={icon} x={76 + i * 248} y={60} at={i * 0.3} size={80} blue={i === 0} />
          <Words x={76 + i * 248} y={130} size={16} anchor="middle" head>
            {i ? to : from}
          </Words>
        </g>
      ))}
      <Pop x={200} y={62} at={0.3}>
        <circle className={flat.white} r="25" />
        <Glyph icon={middle} x={0} y={0} size={26} />
      </Pop>
    </Result>
  )
}

/** A sheet of notes to which one more line is added. */
function AddedNote({ icon, line }: { icon: LucideIcon; line: string }) {
  return (
    <Result h={160}>
      <Card x={14} y={12} w={372} h={136}>
        <Tile icon={icon} x={46} y={46} at={0} size={50} blue />
        <Bar x={86} y={30} w={210} h={10} />
        <Bar x={86} y={52} w={150} h={10} />
        <Before>
          <rect className={flat.slot} x="18" y="84" width="336" height="38" rx="10" />
        </Before>
        <After>
          <rect className={styles.rowOn} x="18" y="84" width="336" height="38" rx="10" />
          <Words x={34} y={109} size={16}>
            {line}
          </Words>
          <Tick x={332} y={103} at={0} />
        </After>
      </Card>
    </Result>
  )
}

/** Two bars or more, each with its name. */
function Columns({ names, heights }: { names: string[]; heights: number[] }) {
  const step = 372 / names.length
  return (
    <Result h={170}>
      <path className={flat.track} d="M14 134H386" />
      {names.map((name, i) => (
        <g key={name}>
          <rect className={i % 2 ? flat.blue : flat.violet} x={14 + step * i + step / 2 - 24} y={132 - (heights[i] ?? 50)} width="48" height={heights[i]} rx="8" data-build="grow" data-at={0.1 + i * 0.12} />
          <Words x={14 + step * (i + 0.5)} y={158} size={14.5} anchor="middle">
            {name}
          </Words>
        </g>
      ))}
    </Result>
  )
}

/** Several things that are joined into one. */
function Joined({ icons, icon, name }: { icons: LucideIcon[]; icon: LucideIcon; name: string }) {
  return (
    <Result h={170}>
      {icons.map((_, i) => (
        <Flow key={i} d={`M64 ${32 + i * 53}C160 ${32 + i * 53} 170 85 250 85`} at={0.05 + i * 0.08} wait={i * 0.7} blue={i % 2 === 1} />
      ))}
      {icons.map((item, i) => (
        <Tile key={i} icon={item} x={54} y={32 + i * 53} at={i * 0.08} size={46} blue={i % 2 === 1} />
      ))}
      <Pop x={312} y={85} at={0.4}>
        <Card x={-72} y={-56} w={144} h={112}>
          <Glyph icon={icon} x={72} y={42} size={44} />
          <Words x={72} y={92} size={16} anchor="middle" head>
            {name}
          </Words>
        </Card>
      </Pop>
      <Tick x={380} y={34} at={0.7} />
    </Result>
  )
}

/** A new order from the channel comes into the list. */
function NewOrder({ icon, item }: { icon: LucideIcon; item: string }) {
  return (
    <Result h={92}>
      <Card x={14} y={12} w={372} h={68}>
        <Tile icon={icon} x={42} y={34} at={0} size={46} blue />
        <Words x={78} y={30} size={16} head>
          New order
        </Words>
        <Words x={78} y={52} size={14.5} tone="soft">
          {item}
        </Words>
        <Before>
          <Pill x={350} y={20} size={15} tone="blue" end>
            Arriving
          </Pill>
        </Before>
        <After>
          <Pill x={350} y={20} size={15} tone="strong" end>
            In Linnworks
          </Pill>
        </After>
      </Card>
    </Result>
  )
}

export const results: Record<string, ReactNode> = {
  // Macros
  'missing-phone-number-and-email': (
    <Result h={144}>
      <Field y={10} icon={Phone} label="Phone" to="00000 000000" />
      <Field y={78} icon={Mail} label="Email" to="name@example.com" />
    </Result>
  ),
  'print-shipping-label-and-save-in-ftp': (
    <Result h={186}>
      <rect className={flat.frame} x="26" y="18" width="142" height="54" rx="13" />
      <Glyph icon={Printer} x={97} y={44} size={30} tone="iconLight" />
      <g className={styles.printed}>
        <rect className={flat.paper} x="46" y="68" width="102" height="102" rx="6" />
        <Bar x={58} y={82} w={60} h={7} />
        <Bar x={58} y={96} w={42} h={7} tone="blueTint" />
        <Barcode x={58} y={114} w={78} h={40} />
      </g>
      <Flow d="M156 122H260" at={0.3} blue />
      <Pop x={316} y={104} at={0.4}>
        <Card x={-60} y={-58} w={120} h={120}>
          <Glyph icon={FolderDown} x={60} y={46} size={52} tone="iconBlue" />
          <Words x={60} y={100} size={18} anchor="middle" head>
            FTP
          </Words>
        </Card>
      </Pop>
      <Tick x={374} y={48} at={0.7} />
    </Result>
  ),
  'assign-payment-method-by-source-and-sub-source': (
    <Result h={144}>
      <Field y={10} icon={Store} label="Source" from="Channel A" to="Matched" />
      <Field y={78} icon={CreditCard} label="Payment method" to="Method A" />
    </Result>
  ),
  'shipping-delivery-note': <AddedNote icon={StickyNote} line="Leave in the porch" />,
  'mark-order-process-shipping-label-printed': (
    <Result h={144}>
      <Field y={10} icon={Package} label="Order 1001" from="Open" to="Label printed" />
      <Field y={78} icon={Package} label="Order 1002" from="Open" to="Label printed" />
    </Result>
  ),
  'auto-archive-inventory': (
    <Result h={170}>
      <g className={styles.sink}>
        <Parcel x={164} y={10} scale={1.2} blue />
      </g>
      <rect className={flat.violetDark} x="104" y="84" width="192" height="76" rx="12" />
      <rect className={flat.violet} x="92" y="72" width="216" height="26" rx="8" />
      <Glyph icon={Archive} x={200} y={128} size={38} tone="iconLight" />
      <Parcel x={20} y={108} />
      <Parcel x={320} y={108} />
    </Result>
  ),
  'reduce-items-discount': (
    <Result h={144}>
      <Field y={10} icon={Percent} label="Discount" from="20%" to="10%" />
      <Field y={78} icon={ShoppingCart} label="Order item" from="Waiting" to="Updated" />
    </Result>
  ),
  'ioss-note': <AddedNote icon={Hash} line="IOSS: IM0000000000" />,
  'auto-file-manifest': (
    <Result h={170}>
      <Flow d="M126 84H270" at={0.2} />
      {[2, 1, 0].map(i => (
        <Card key={i} x={26 + i * 12} y={18 + i * 9} w={100} h={118} rx={8}>
          <Bar x={14} y={18} w={58} h={8} />
          <Bar x={14} y={36} w={70} h={8} />
          <Bar x={14} y={54} w={44} h={8} tone="blueTint" />
        </Card>
      ))}
      <g className={styles.beat}>
        <Tile icon={Mail} x={320} y={74} at={0.4} size={92} blue />
      </g>
      <Tick x={364} y={32} at={0.6} />
      <Words x={320} y={150} size={16} anchor="middle" head>
        Filed
      </Words>
    </Result>
  ),
  'hypership-ai': (
    <Result h={170}>
      {[0.95, 1.45, 1.95].map((scale, i) => (
        <g key={scale}>
          {i === 1 && <rect className={styles.rowOn} x="136" y="14" width="124" height="142" rx="16" />}
          <Parcel x={[44, 154, 270][i] ?? 0} y={128 - 52 * scale} scale={scale} blue={i !== 1} />
        </g>
      ))}
      <path className={flat.track} d="M20 132H380" />
      <Words x={198} y={150} size={14.5} anchor="middle">
        Best fit
      </Words>
      <Tick x={258} y={20} at={0.6} />
    </Result>
  ),

  // On-screen automation
  'change-despatch-date': (
    <Result h={144}>
      <Field y={10} icon={CalendarDays} label="Despatch date" from="12 May" to="15 May" />
      <Field y={78} icon={Package} label="Order 1001" from="Waiting" to="Updated" />
    </Result>
  ),
  'package-splitter': (
    <Result h={170}>
      <Flow d="M118 86C190 86 190 46 262 46" at={0.15} />
      <Flow d="M118 86C190 86 190 126 262 126" at={0.2} blue wait={0.6} />
      <Parcel x={28} y={42} scale={1.65} />
      <Pop x={306} y={46} at={0.4}>
        <Parcel x={-36} y={-31} scale={1.2} />
      </Pop>
      <Pop x={306} y={126} at={0.5}>
        <Parcel x={-36} y={-31} scale={1.2} blue />
      </Pop>
      <Tick x={350} y={46} at={0.7} />
      <Tick x={350} y={126} at={0.75} />
    </Result>
  ),
  'run-macro': <Turn left={ListChecks} right={Package} middle={Workflow} from="Macro chosen" to="Orders done" />,
  'rename-sku': (
    <Result h={76}>
      <Field y={10} icon={Tag} label="SKU" from="SKU-001" to="BLUE-MUG-01" />
    </Result>
  ),

  // Shipping
  'dhl-de-integration': (
    <Result>
      <Flow d="M150 66H262" at={0.2} />
      <Card x={30} y={14} w={118} h={120}>
        <Words x={59} y={30} size={15} anchor="middle" head>
          Manifest
        </Words>
        {[0, 1, 2].map(i => (
          <g key={i}>
            <Bar x={16} y={48 + i * 22} w={58} h={8} />
            <circle className={flat.violet} cx="96" cy={52 + i * 22} r="5" />
          </g>
        ))}
      </Card>
      <Tile icon={Truck} x={314} y={72} at={0.4} size={102} blue />
      <Tick x={362} y={26} at={0.7} />
    </Result>
  ),
  'stream-shipping-integration': (
    <Result>
      <Flow d="M50 112C120 30 170 132 230 78S320 40 350 56" at={0.1} blue />
      {[[50, 112], [230, 78], [350, 56]].map(([x = 0, y = 0], i) => (
        <g key={x} data-build="pop" data-at={0.15 + i * 0.25}>
          <MapPin x={x - 22} y={y - 41} size={44} className={cx(flat.iconLight, i === 1 ? flat.blue : flat.violet)} strokeWidth={1.6} />
        </g>
      ))}
    </Result>
  ),
  'stream-shipping-and-planning': <Turn left={BarcodeIcon} right={Truck} from="Scanned" to="On the van" />,

  // Channels
  'bandcamp-channel-integration': <NewOrder icon={Disc3} item="Record" />,
  'ecwid-channel-integration': <NewOrder icon={ShoppingBag} item="Shop item" />,
  'shopware-channel-integration': <NewOrder icon={Shirt} item="Shirt" />,
  'webflow-integration': <NewOrder icon={PanelsTopLeft} item="Website item" />,

  // Custom scripts
  'order-invoice-printing-history': (
    <Result>
      <Flow d="M50 58H350" at={0} span={0.6} />
      {['Order in', 'Printed', 'Printed again'].map((name, i) => (
        <g key={name}>
          <Tile icon={i ? Printer : ShoppingCart} x={62 + i * 138} y={58} at={0.1 + i * 0.2} size={62} blue={i === 1} />
          <Words x={62 + i * 138} y={122} size={15} anchor="middle">
            {name}
          </Words>
        </g>
      ))}
    </Result>
  ),
  'sales-by-sub-source-channels': <Columns names={['Shop 1', 'Shop 2', 'Shop 3', 'Shop 4']} heights={[108, 72, 90, 48]} />,
  'channel-inventory-report-by-location': (
    <Result h={150}>
      {['Location 1', 'Location 2', 'Location 3'].map((name, i) => (
        <g key={name}>
          <Glyph icon={Warehouse} x={34} y={28 + i * 47} size={28} tone={i === 1 ? 'iconBlue' : 'icon'} />
          <Words x={60} y={34 + i * 47} size={15.5}>
            {name}
          </Words>
          <Level x={168} y={23 + i * 47} w={214} part={[0.8, 0.45, 0.62][i] ?? 0.5} blue={i === 1} at={0.15 + i * 0.15} />
        </g>
      ))}
    </Result>
  ),
  'multi-channel-price-comparison-description': <Columns names={['Amazon', 'eBay', 'Website', 'Etsy']} heights={[88, 96, 80, 104]} />,
  'stock-item-dimensions-and-packaging': (
    <Result h={170}>
      <Parcel x={130} y={14} scale={2.1} />
      <Flow d="M130 142H256" at={0.3} still />
      <Flow d="M282 14V122" at={0.4} blue still />
      <Words x={193} y={165} size={16} anchor="middle">
        20 cm
      </Words>
      <Words x={296} y={74} size={16}>
        20 cm
      </Words>
      <Pop x={62} y={70} at={0.6}>
        <Pill x={-42} y={-14} size={16} tone="strong">
          0.5 kg
        </Pill>
      </Pop>
    </Result>
  ),
  'ebay-orders-with-item-details': (
    <Result h={150}>
      {[0, 1].map(i => (
        <Card key={i} x={14} y={8 + i * 70} w={372} h={60} rx={12}>
          <Glyph icon={ShoppingCart} x={32} y={30} size={26} tone={i ? 'iconBlue' : 'icon'} />
          <Words x={60} y={36} size={15.5}>
            {`Order 100${i + 1}`}
          </Words>
          <Glyph icon={Package} x={186} y={30} size={26} tone={i ? 'iconBlue' : 'icon'} />
          <Bar x={212} y={26} w={92} h={9} at={0.3 + i * 0.1} />
          <Tick x={342} y={30} at={0.5 + i * 0.15} />
        </Card>
      ))}
    </Result>
  ),
  'product-commodity-codes': <Turn left={Package} right={Hash} from="Product" to="0000 00 01" />,
  'active-fba-inventory-analysis': (
    <Result h={170}>
      <circle className={flat.violetSoft} cx="98" cy="85" r="66" />
      <path className={flat.curve} d="M98 33A52 52 0 1 1 48.55 101.07" pathLength={1} data-build="draw" data-at="0.1" data-span="0.6" style={{ strokeWidth: 20 }} strokeLinecap="butt" />
      <Glyph icon={Box} x={98} y={85} size={38} />
      {['Active', 'Prime', 'Custom'].map((name, i) => (
        <g key={name}>
          <circle className={i === 1 ? flat.blue : flat.violet} cx="206" cy={40 + i * 45} r="8" />
          <Words x={224} y={46 + i * 45} size={16}>
            {name}
          </Words>
          <Bar x={300} y={36 + i * 45} w={[80, 56, 34][i] ?? 40} h={10} tone={i === 1 ? 'blueTint' : 'tint'} at={0.3 + i * 0.1} />
        </g>
      ))}
    </Result>
  ),
  'sales-analysis-of-processed-orders': (
    <Result h={170}>
      <path className={flat.track} d="M20 142H380" />
      <path className={flat.violetSoft} d="M24 142V112L94 92L164 104L234 60L304 72L376 28V142Z" />
      <Flow d="M24 112L94 92L164 104L234 60L304 72L376 28" at={0.1} span={0.7} />
      <Words x={200} y={164} size={15} anchor="middle">
        Last 6 months
      </Words>
    </Result>
  ),
  'channel-inventory-aggregation-by-source-and-subsources': <Joined icons={[Store, ShoppingBag, ShoppingCart]} icon={Layers} name="All sources" />,
  'ebay-channel-linking-report': (
    <Result h={144}>
      <Field y={10} icon={Link2} label="Listing 1" to="Linked" />
      <Field y={78} icon={Unlink} label="Listing 2" from="Not linked" to="In the report" />
    </Result>
  ),
  'channel-linking-report': <Joined icons={[Tag, Tag, Tag]} icon={Link2} name="One SKU" />,
  'sku-details-size-colour-and-quantity': (
    <Result h={160}>
      <Tile icon={Shirt} x={64} y={78} at={0} size={98} />
      {['S', 'M', 'L'].map((size, i) => (
        <Pop key={size} x={168 + i * 62} y={44} at={0.2 + i * 0.1}>
          <rect className={i === 1 ? flat.violet : flat.white} x="-24" y="-22" width="48" height="44" rx="11" />
          <Words x={0} y={7} size={18} tone={i === 1 ? 'light' : undefined} anchor="middle" head>
            {size}
          </Words>
        </Pop>
      ))}
      {[flat.blue, flat.violet, flat.navy, flat.violetTint].map((tone, i) => (
        <circle key={tone} className={tone} cx={160 + i * 48} cy="116" r="17" data-build="pop" data-at={0.4 + i * 0.08} />
      ))}
    </Result>
  ),
  'fba-shipment-task-details': (
    <Result h={150}>
      {['Pack the boxes', 'Print the labels', 'Book the van'].map((task, i) => (
        <g key={task}>
          <Tick x={34} y={28 + i * 47} at={0.15 + i * 0.2} />
          <Words x={58} y={34 + i * 47} size={16}>
            {task}
          </Words>
          <Glyph icon={Clock} x={290} y={28 + i * 47} size={22} tone="iconBlue" />
          <Bar x={312} y={23 + i * 47} w={64} h={10} tone="blueTint" />
        </g>
      ))}
    </Result>
  ),
  'inventory-sales-analysis-by-category': (
    <Result h={170}>
      <path className={flat.track} d="M20 134H380" />
      {['Category A', 'Category B', 'Category C'].map((name, i) => (
        <g key={name}>
          <rect className={flat.violet} x={46 + i * 122} y={132 - [92, 60, 76][i]!} width="30" height={[92, 60, 76][i]} rx="6" data-build="grow" data-at={0.1 + i * 0.12} />
          <rect className={flat.blue} x={82 + i * 122} y={132 - [58, 84, 44][i]!} width="30" height={[58, 84, 44][i]} rx="6" data-build="grow" data-at={0.16 + i * 0.12} />
          <Words x={79 + i * 122} y={158} size={14.5} anchor="middle">
            {name}
          </Words>
        </g>
      ))}
    </Result>
  ),
  'skus-with-invalid-bin-rack-in-aisle': (
    <Result h={170}>
      <rect className={flat.frame} x="28" y="14" width="10" height="146" rx="4" />
      <rect className={flat.frame} x="362" y="14" width="10" height="146" rx="4" />
      {[72, 144].map((y, row) => (
        <g key={y}>
          <rect className={flat.desk} x="22" y={y} width="356" height="10" rx="5" />
          {[0, 1, 2, 3].map(i => (row === 1 && i === 2 ? null : <Parcel key={i} x={56 + i * 78} y={y - 47} scale={0.9} blue={(i + row) % 3 === 1} />))}
        </g>
      ))}
      <rect className={flat.slot} x="212" y="97" width="54" height="46" rx="7" />
      <Warning x={239} y={120} at={0.5} />
    </Result>
  ),
  'retrieve-linked-skus-and-replace': (
    <Result h={144}>
      <Field y={10} icon={Tag} label="Linked SKU" from="SKU-001" to="SKU-101" />
      <Field y={78} icon={Tag} label="Linked SKU" from="SKU-002" to="SKU-102" />
    </Result>
  ),
  'retrieve-linked-channel-skus': <Turn left={Database} right={FileText} middle={Link2} from="Linked SKUs" to="Your list" />,
}

