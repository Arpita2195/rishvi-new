import { Blocks, CircleCheck, CreditCard, Headset, MousePointer2, PackageCheck, Palette, Share2, Truck } from 'lucide-react'
import { drawingStyles as styles, Bar, Canvas, Page, Product, ShopFront, Somebody, Tick, Tile } from '@/shared/components/ui/FlatDrawing'

// The drawings of the six WooCommerce services and of the features, in page order.

/** Colours, blocks and settings of the theme change the shop beside them. */
export function ThemeScene() {
  return (
    <Canvas w={240} h={270}>
      <path className={styles.backdrop} d="M10 146C6 60 58 12 124 14C194 16 236 70 232 148C228 220 184 258 118 256C50 254 14 216 10 146Z" />
      <Page x={26} y={30} w={176} h={150}>
        <Bar x={12} y={32} w={152} h={42} tone="soft" />
        <Bar x={12} y={32} w={152} h={42} tone="violet" at={0.24} />
        <Bar x={24} y={43} w={64} tone="white" />
        <Bar x={24} y={57} w={40} h={6} tone="blueTint" />
        {[0, 1, 2].map(i => (
          <Product key={i} x={12 + i * 53} y={84} w={46} h={54} blue={i === 1} at={0.4 + i * 0.08} />
        ))}
      </Page>
      <g data-build="move" data-y="40" data-at="0.04" data-span="0.24">
        <rect className={styles.paper} x="70" y="164" width="150" height="82" rx="14" />
        {[styles.violet, styles.blue, styles.violetTint, styles.navy].map((colour, i) => (
          <circle key={i} className={colour} cx={92 + i * 28} cy="186" r="10" />
        ))}
        <circle className={styles.swatch} cx="92" cy="186" r="14" />
        {[210, 230].map((y, i) => (
          <g key={y}>
            <path className={styles.track} d={`M86 ${y}H204`} />
            <circle className={i ? styles.blue : styles.violet} cx={i ? 128 : 172} cy={y} r="7" data-build="move" data-x={i ? 50 : -60} data-at="0.4" data-span="0.4" />
          </g>
        ))}
      </g>
      <Tile icon={Palette} x={204} y={42} at={0.76} size={44} blue />
    </Canvas>
  )
}

/** A whole shop with payment, delivery and social networks. */
export function FullShopScene() {
  return (
    <Canvas w={240} h={270}>
      <path className={styles.backdrop} d="M10 140C6 58 60 14 126 16C196 18 236 72 232 146C228 218 182 256 116 254C48 252 14 212 10 140Z" />
      {['M120 142C70 126 56 96 54 70', 'M120 142C124 96 124 74 122 52', 'M120 142C172 126 186 98 190 74'].map((d, i) => (
        <path key={d} className={styles.curve} d={d} pathLength={1} data-build="draw" data-at={0.24 + i * 0.12} data-span="0.24" />
      ))}
      <Tile icon={CreditCard} x={52} y={58} at={0.42} size={50} />
      <Tile icon={Share2} x={122} y={40} at={0.54} size={50} blue />
      <Tile icon={Truck} x={192} y={62} at={0.66} size={50} />
      <ellipse className={styles.ground} cx="120" cy="238" rx="92" ry="7" />
      <g data-build="grow" data-at="0" data-span="0.24">
        <ShopFront x={34} y={92} scale={1.56} />
      </g>
      <Tick x={208} y={122} at={0.82} />
    </Canvas>
  )
}

/** A designer draws the pages of a shop. */
export function DesignerScene() {
  return (
    <Canvas w={240} h={270}>
      <path className={styles.backdrop} d="M10 142C6 58 58 12 124 14C196 16 236 72 232 148C228 220 182 256 116 254C48 252 14 214 10 142Z" />
      <Page x={20} y={22} w={200} h={134}>
        <Bar x={14} y={32} w={78} h={9} tone="navy" at={0.04} />
        <Bar x={14} y={48} w={110} at={0.12} />
        <rect className={styles.blueSoft} x="14" y="64" width="80" height="56" rx="8" data-build="pop" data-at="0.2" data-span="0.18" />
        <path className={styles.blue} d="M20 116L44 84L60 102L70 92L88 116Z" data-build="pop" data-at="0.28" data-span="0.18" />
        <rect className={styles.slot} x="104" y="64" width="82" height="56" rx="8" />
      </Page>
      <g data-build="move" data-x="34" data-y="24" data-at="0.4" data-span="0.3">
        <MousePointer2 className={styles.pointer} x="188" y="100" size={26} strokeWidth={1.8} />
      </g>
      <Somebody who="maya" x={112} y={158} scale={0.82} />
      <path className={styles.desk} d="M30 246H210A6 6 0 0 1 216 252V256H24V252A6 6 0 0 1 30 246Z" />
      <path className={styles.frame} d="M146 246L152 212A6 6 0 0 1 158 207H202A6 6 0 0 1 208 213L204 246Z" />
      <circle className={styles.violetTint} cx="178" cy="228" r="5" />
    </Canvas>
  )
}

/** An extension that is made to measure and tested clicks into the shop. */
export function ExtensionScene() {
  return (
    <Canvas w={240} h={270}>
      <path className={styles.backdrop} d="M10 142C6 58 58 12 124 14C196 16 236 72 232 148C228 220 182 256 116 254C48 252 14 214 10 142Z" />
      <rect className={styles.frame} x="24" y="28" width="164" height="110" rx="14" />
      {[42, 54, 66].map(x => (
        <circle key={x} className={styles.dot} cx={x} cy="44" r="3.500" />
      ))}
      <Bar x={42} y={62} w={56} tone="blueTint" at={0.04} />
      <Bar x={106} y={62} w={40} at={0.1} />
      <Bar x={58} y={80} w={76} at={0.16} />
      <Bar x={58} y={98} w={44} tone="blueTint" at={0.22} />
      <Bar x={110} y={98} w={52} at={0.28} />
      <Bar x={42} y={116} w={34} tone="blueTint" at={0.34} />
      <Page x={44} y={158} w={160} h={88}>
        <Product x={12} y={30} w={42} h={46} blue />
        <rect className={styles.slot} x="62" y="30" width="86" height="46" rx="8" />
      </Page>
      <g data-build="move" data-x="34" data-y="-96" data-at="0.38" data-span="0.36">
        <rect className={styles.violet} x="106" y="188" width="86" height="46" rx="10" />
        <Blocks className={styles.iconLight} x="116" y="199" size={24} strokeWidth={2} />
        <Bar x={148} y={208} w={34} h={6} tone="white" />
      </g>
      <Tick x={204} y={160} at={0.8} />
    </Canvas>
  )
}

/** Products, orders and customers move from the old shop to the new one. */
export function MovingScene() {
  const goods = [
    [122, 40, -56, 8],
    [172, 56, -106, -8],
    [200, 98, -134, -50],
  ] as const
  return (
    <Canvas w={240} h={270}>
      <path className={styles.backdrop} d="M10 142C6 58 58 12 124 14C196 16 236 72 232 148C228 220 182 256 116 254C48 252 14 214 10 142Z" />
      <g className={styles.faded}>
        <ShopFront x={20} y={26} scale={0.84} blue />
      </g>
      <path className={styles.route} d="M106 42C160 26 198 58 198 118" />
      {goods.map(([x, y, dx, dy], i) => (
        <g key={x} data-build="move" data-x={dx} data-y={dy} data-at={0.4 - i * 0.16} data-span="0.4">
          <rect className={i % 2 ? styles.blue : styles.violet} x={x - 17} y={y - 17} width="34" height="34" rx="9" />
          <rect className={styles.white} x={x - 4} y={y - 17} width="8" height="14" rx="2" />
        </g>
      ))}
      <ellipse className={styles.ground} cx="160" cy="246" rx="74" ry="6" />
      <ShopFront x={94} y={128} scale={1.26} />
      <Tile icon={PackageCheck} x={52} y={206} at={0.72} size={46} blue />
    </Canvas>
  )
}

/** Somebody looks after the shop: it is up, quick and in order. */
export function CareScene() {
  return (
    <Canvas w={240} h={270}>
      <path className={styles.backdrop} d="M10 142C6 58 58 12 124 14C196 16 236 72 232 148C228 220 182 256 116 254C48 252 14 214 10 142Z" />
      <Page x={22} y={20} w={196} h={128}>
        <Bar x={14} y={32} w={64} h={8} tone="navy" />
        <path className={styles.curve} d="M14 86H50L62 68L78 103L92 77L100 86H182" pathLength={1} data-build="draw" data-at="0.04" data-span="0.5" />
        {[0, 1, 2].map(i => (
          <g key={i} data-build="pop" data-at={0.4 + i * 0.12} data-span="0.14">
            <CircleCheck className={i === 1 ? styles.iconBlue : styles.icon} x={14 + i * 58} y="46" size={16} strokeWidth={2.6} />
            <Bar x={35 + i * 58} y={51} w={26} />
          </g>
        ))}
      </Page>
      <Somebody who="noah" x={98} y={160} scale={0.82} />
      <path className={styles.desk} d="M30 246H210A6 6 0 0 1 216 252V256H24V252A6 6 0 0 1 30 246Z" />
      <Tile icon={Headset} x={184} y={186} at={0.7} size={54} blue />
    </Canvas>
  )
}

/** The owner of a shop with the parts it comes with. */
export function FeaturesScene() {
  return (
    <Canvas w={360} h={400}>
      <path className={styles.backdrop} d="M16 210C10 88 92 18 190 20C292 22 354 100 348 214C342 326 274 382 176 380C76 378 22 322 16 210Z" />
      <Page x={34} y={42} w={270} h={200}>
        <Bar x={16} y={34} w={86} h={9} tone="navy" />
        <Bar x={198} y={32} w={56} h={14} tone="blue" />
        {Array.from({ length: 8 }, (_, i) => (
          <Product key={i} x={16 + (i % 4) * 61} y={58 + Math.floor(i / 4) * 68} w={54} h={60} blue={i % 3 === 1} at={0.04 + i * 0.05} />
        ))}
      </Page>
      <Tile icon={CreditCard} x={306} y={92} at={0.5} size={54} />
      <Tile icon={Truck} x={322} y={164} at={0.6} size={50} blue />
      <Somebody who="lena" x={170} y={234} scale={1.12} />
      <path className={styles.desk} d="M36 356H316A7 7 0 0 1 323 363V370H29V363A7 7 0 0 1 36 356Z" />
      <path className={styles.frame} d="M218 356L226 312A7 7 0 0 1 233 306H299A7 7 0 0 1 306 313L300 356Z" />
      <circle className={styles.violetTint} cx="262" cy="332" r="7" />
      <g data-build="pop" data-at="0.7" data-span="0.16">
        <rect className={styles.paper} x="20" y="262" width="82" height="66" rx="12" />
        {[278, 294, 310].map((y, i) => (
          <g key={y}>
            <circle className={i === 1 ? styles.blue : styles.violet} cx="36" cy={y + 2} r="5" />
            <Bar x={48} y={y - 1} w={[42, 32, 38][i] ?? 36} h={6} />
          </g>
        ))}
      </g>
    </Canvas>
  )
}

/** A shop behind a shield, for the dark panel. */
export function TrustScene() {
  return (
    <Canvas w={240} h={260}>
      <circle className={styles.glow} cx="120" cy="130" r="112" />
      <circle className={styles.glow} cx="120" cy="130" r="84" />
      <Page x={26} y={36} w={188} h={140}>
        <Bar x={14} y={33} w={72} h={8} tone="navy" />
        {[0, 1, 2].map(i => (
          <Product key={i} x={14 + i * 55} y={54} w={49} h={56} blue={i === 1} at={0.04 + i * 0.08} />
        ))}
        <Bar x={14} y={120} w={104} />
      </Page>
      <g data-build="pop" data-at="0.34" data-span="0.24">
        <path className={styles.shieldEdge} d="M120 106L176 126V174C176 208 152 232 120 244C88 232 64 208 64 174V126Z" />
        <path className={styles.markTickLarge} d="M96 174L113 192L146 156" pathLength={1} data-build="draw" data-at="0.6" data-span="0.24" />
      </g>
    </Canvas>
  )
}
