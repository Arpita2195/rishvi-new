import { Contact, CreditCard, FileSpreadsheet, MousePointer2, Package, Plug, Puzzle, ReceiptText, Search, ShoppingCart, Star, Store, Truck, Users, Zap } from 'lucide-react'
import { drawingStyles as styles, Bar, Canvas, Page, Product, Somebody, Tick, Tile } from '@/shared/components/ui/FlatDrawing'

// The drawings of the eight Magento benefits, in their order.

/** A customer in front of a full catalogue; everything around it is taken care of. */
export function CatalogScene() {
  return (
    <Canvas w={420} h={316}>
      <path className={styles.backdrop} d="M18 164C12 60 104 8 214 10C330 12 410 70 404 170C398 260 326 304 206 304C88 304 24 262 18 164Z" />
      <Page x={42} y={22} w={272} h={252}>
        <Bar x={14} y={31} w={150} h={16} tone="soft" />
        <ShoppingCart className={styles.icon} x="230" y="30" size={18} strokeWidth={2.2} />
        {Array.from({ length: 12 }, (_, i) => (
          <Product key={i} x={14 + (i % 4) * 63} y={58 + Math.floor(i / 4) * 62} w={55} h={55} blue={i % 3 === 1} at={0.04 + i * 0.04} />
        ))}
      </Page>
      <ellipse className={styles.ground} cx="322" cy="300" rx="84" ry="6" />
      <Somebody who="sam" x={322} y={182} scale={1.03} />
      <Tile icon={Zap} x={40} y={78} at={0.5} size={40} />
      <Tile icon={Users} x={376} y={84} at={0.6} size={46} blue />
      <Tile icon={Star} x={48} y={252} at={0.7} size={42} blue />
      <Tick x={314} y={36} at={0.82} />
    </Canvas>
  )
}

/** Everything on one page: address, delivery, payment and one button. */
export function OneStepScene() {
  return (
    <Canvas w={300} h={210}>
      <path className={styles.backdrop} d="M12 112C8 44 78 10 154 12C236 14 294 50 290 116C286 176 226 200 148 200C64 200 16 172 12 112Z" />
      <Page x={40} y={18} w={196} h={174}>
        <Bar x={14} y={32} w={70} tone="navy" />
        {[0, 1].map(i => (
          <g key={i}>
            <rect className={styles.violetSoft} x="14" y={48 + i * 27} width="168" height="20" rx="6" />
            <Bar x={23} y={55 + i * 27} w={i ? 84 : 112} at={0.08 + i * 0.14} />
          </g>
        ))}
        <rect className={styles.blueSoft} x="14" y="102" width="168" height="30" rx="8" />
        <CreditCard className={styles.iconBlue} x="22" y="108" size={18} strokeWidth={2.2} />
        <Bar x={48} y={114} w={96} tone="blueTint" at={0.38} />
        <rect className={styles.violetTint} x="14" y="142" width="168" height="22" rx="8" />
        <Bar x={14} y={142} w={168} h={22} tone="violet" at={0.56} />
        <Bar x={70} y={150} w={56} h={6} tone="white" />
      </Page>
      <g data-build="move" data-x="60" data-y="20" data-at="0.4" data-span="0.3">
        <MousePointer2 className={styles.pointer} x="206" y="166" size={32} strokeWidth={1.8} />
      </g>
      <Tick x={236} y={40} at={0.8} />
    </Canvas>
  )
}

/** Products, stock, orders and customers in one place, sold on several channels. */
export function ManageScene() {
  return (
    <Canvas w={300} h={150}>
      {[30, 75, 120].map((y, i) => (
        <path key={y} className={styles.curve} d={`M84 ${y}C116 ${y} 108 75 128 75M172 75C192 75 184 ${y} 216 ${y}`} pathLength={1} data-build="draw" data-at={0.12 + i * 0.1} data-span="0.3" />
      ))}
      <Tile icon={Package} x={62} y={28} at={0.02} size={42} />
      <Tile icon={ReceiptText} x={62} y={75} at={0.08} size={42} blue />
      <Tile icon={Contact} x={62} y={122} at={0.14} size={42} />
      <rect className={styles.paper} x="118" y="42" width="66" height="66" rx="18" />
      <Store className={styles.icon} x="134" y="58" size={34} strokeWidth={1.9} />
      <g data-build="pop" data-at="0.5" data-span="0.16">
        <Product x={216} y={6} w={44} h={42} blue />
      </g>
      <g data-build="pop" data-at="0.6" data-span="0.16">
        <Product x={216} y={54} w={44} h={42} />
      </g>
      <g data-build="pop" data-at="0.7" data-span="0.16">
        <Product x={216} y={102} w={44} h={42} blue />
      </g>
    </Canvas>
  )
}

/** More visitors become customers. */
export function ConversionScene() {
  return (
    <Canvas w={300} h={150}>
      <path className={styles.track} d="M42 132H258" />
      {[34, 48, 66, 88].map((h, i) => (
        <rect key={h} className={i === 3 ? styles.violet : i === 1 ? styles.blueTint : styles.violetTint} x={62 + i * 48} y={130 - h} width="32" height={h} rx="7" data-build="grow" data-at={0.04 + i * 0.12} data-span="0.2" />
      ))}
      <path className={styles.curve} d="M58 82C110 78 150 58 234 18" pathLength={1} data-build="draw" data-at="0.24" data-span="0.46" />
      <path className={styles.paperLine} d="M218 15L236 17L230 34" data-build="pop" data-at="0.66" data-span="0.12" />
      <Tick x={258} y={48} at={0.78} />
    </Canvas>
  )
}

/** The rows of a sheet become products in the shop. */
export function ImportScene() {
  return (
    <Canvas w={300} h={150}>
      <rect className={styles.paper} x="22" y="14" width="104" height="124" rx="12" />
      <FileSpreadsheet className={styles.iconBlue} x="32" y="22" size={20} strokeWidth={2} />
      <Bar x={58} y={29} w={50} tone="navy" />
      {[0, 1, 2, 3].map(i => (
        <g key={i} data-build="move" data-x="-30" data-at={0.02 + i * 0.06} data-span="0.16">
          <Bar x={32} y={52 + i * 21} w={84} h={14} tone={i % 2 ? 'blueTint' : 'soft'} />
        </g>
      ))}
      <path className={styles.curve} d="M132 76H162" pathLength={1} data-build="draw" data-at="0.26" data-span="0.2" />
      <path className={styles.paperLine} d="M154 67L164 76L154 85" data-build="pop" data-at="0.42" data-span="0.1" />
      <Page x={172} y={14} w={110} h={124}>
        {Array.from({ length: 6 }, (_, i) => (
          <Product key={i} x={9 + (i % 3) * 32} y={30 + Math.floor(i / 3) * 45} w={28} h={40} blue={i % 2 === 1} at={0.44 + i * 0.07} />
        ))}
      </Page>
    </Canvas>
  )
}

/** Plugins click into the shop. */
export function PluginsScene() {
  return (
    <Canvas w={300} h={150}>
      <Page x={92} y={18} w={116} h={114}>
        <Bar x={12} y={31} w={60} tone="navy" />
        <Bar x={12} y={45} w={92} />
        <Product x={12} y={60} w={42} h={44} />
        <Product x={62} y={60} w={42} h={44} blue />
      </Page>
      <g data-build="move" data-x="-46" data-at="0.06" data-span="0.3">
        <Tile icon={Puzzle} x={74} y={52} at={0} size={44} />
      </g>
      <g data-build="move" data-x="46" data-at="0.2" data-span="0.3">
        <Tile icon={Plug} x={226} y={48} at={0} size={44} blue />
      </g>
      <g data-build="move" data-x="-46" data-at="0.34" data-span="0.3">
        <Tile icon={Truck} x={74} y={106} at={0} size={40} blue />
      </g>
      <g data-build="move" data-x="46" data-at="0.48" data-span="0.3">
        <Tile icon={Search} x={226} y={104} at={0} size={40} />
      </g>
    </Canvas>
  )
}

/** A block is dragged to its place in the page. */
export function DragDropScene() {
  return (
    <Canvas w={300} h={150}>
      <Page x={40} y={10} w={220} h={132}>
        <Bar x={14} y={31} w={192} h={24} tone="soft" />
        <Bar x={24} y={39} w={70} tone="violet" />
        <Product x={14} y={64} w={58} h={56} blue />
        <rect className={styles.slot} x="81" y="64" width="58" height="56" rx="8" />
        <Product x={148} y={64} w={58} h={56} />
      </Page>
      <g data-build="move" data-x="96" data-y="-44" data-at="0.12" data-span="0.6">
        <rect className={styles.paper} x="125" y="78" width="58" height="56" rx="9" />
        <rect className={styles.violet} x="142" y="87" width="24" height="24" rx="7" />
        <Bar x={137} y={119} w={34} h={5} />
        <MousePointer2 className={styles.pointer} x="168" y="116" size={26} strokeWidth={1.8} />
      </g>
    </Canvas>
  )
}

/** One shop on a computer, a tablet and a phone. */
export function DevicesScene() {
  return (
    <Canvas w={520} h={220}>
      <path className={styles.backdrop} d="M16 122C10 46 126 10 262 12C404 14 510 48 504 126C500 186 396 212 258 212C112 212 20 190 16 122Z" />
      <path className={styles.frame} d="M218 176H268L276 200H210ZM186 198H300A5 5 0 0 1 300 208H186A5 5 0 0 1 186 198Z" />
      <rect className={styles.frame} x="116" y="16" width="254" height="164" rx="13" />
      <rect className={styles.white} x="125" y="25" width="236" height="146" rx="7" />
      <Bar x={136} y={36} w={50} tone="navy" />
      {[270, 300, 330].map(x => (
        <Bar key={x} x={x} y={36} w={20} h={6} />
      ))}
      <Bar x={136} y={52} w={214} h={40} tone="violet" at={0.04} />
      <Bar x={150} y={62} w={76} tone="white" />
      <Bar x={150} y={75} w={50} h={6} tone="blueTint" />
      {[0, 1, 2, 3].map(i => (
        <Product key={i} x={136 + i * 55} y={102} w={49} h={58} blue={i % 2 === 1} at={0.12 + i * 0.07} />
      ))}
      <g data-build="move" data-x="-70" data-at="0.36" data-span="0.24">
        <rect className={styles.frame} x="50" y="74" width="106" height="136" rx="13" />
        <rect className={styles.white} x="58" y="82" width="90" height="120" rx="7" />
        <Bar x={66} y={90} w={74} h={26} tone="violet" />
        <Bar x={74} y={100} w={34} h={6} tone="white" />
        <Product x={66} y={124} w={34} h={34} />
        <Product x={106} y={124} w={34} h={34} blue />
        <Product x={66} y={163} w={34} h={34} blue />
        <Product x={106} y={163} w={34} h={34} />
      </g>
      <g data-build="move" data-x="70" data-at="0.54" data-span="0.24">
        <rect className={styles.frame} x="380" y="70" width="70" height="138" rx="14" />
        <rect className={styles.white} x="386" y="76" width="58" height="126" rx="9" />
        <Bar x={392} y={86} w={46} h={24} tone="violet" />
        <Bar x={398} y={95} w={22} h={5} tone="white" />
        <Product x={392} y={117} w={46} h={34} blue />
        <Product x={392} y={157} w={46} h={34} />
      </g>
      <Tick x={450} y={74} at={0.84} />
    </Canvas>
  )
}
