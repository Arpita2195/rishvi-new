import { CalendarCheck2, FileText, Headset, MailCheck, MousePointer2, Palette, Search, ShoppingBag, SlidersHorizontal, Trophy, UserRound } from 'lucide-react'
import type { ReactNode } from 'react'
import { drawingStyles as styles, Bar, Canvas, Page, Product, Somebody, Tick, Tile } from '@/shared/components/ui/FlatDrawing'

// The drawings of the Services page, in page order.

const Small = (props: { children: ReactNode }) => <Canvas w={300} h={150} {...props} />

/** Numbers of the business on one board. */
export function AnalyticsScene() {
  return (
    <Canvas w={440} h={292}>
      <Page x={14} y={12} w={412} h={250}>
        <Bar x={20} y={36} w={92} h={10} tone="navy" />
        <Bar x={336} y={34} w={56} h={14} tone="blue" />
        <rect className={styles.violetSoft} x="20" y="62" width="238" height="168" rx="12" />
        {[44, 62, 54, 84, 98, 122].map((h, i) => (
          <rect key={h} className={i % 2 ? styles.blue : styles.violet} x={38 + i * 35} y={218 - h} width="21" height={h} rx="5" data-build="grow" data-at={i * 0.07} data-span="0.3" />
        ))}
        <path className={styles.curve} d="M48 158C78 142 96 140 118 138S166 110 188 104S222 84 240 74" pathLength={1} data-build="draw" data-at="0.3" data-span="0.45" />
        <rect className={styles.blueSoft} x="270" y="62" width="122" height="94" rx="12" />
        <circle className={styles.blueTint} cx="331" cy="109" r="34" />
        <path className={styles.violet} d="M331 109V75A34 34 0 0 1 360.400 126Z" data-build="pop" data-at="0.4" data-span="0.2" />
        <circle className={styles.white} cx="331" cy="109" r="15" />
        <rect className={styles.violetSoft} x="270" y="166" width="122" height="64" rx="12" />
        {[182, 198, 214].map((y, i) => (
          <g key={y}>
            <circle className={i === 1 ? styles.blue : styles.violet} cx="286" cy={y} r="4.500" />
            <Bar x={298} y={y - 3.5} w={[78, 56, 68][i] ?? 0} at={0.5 + i * 0.08} />
          </g>
        ))}
      </Page>
      <Tick x={424} y={34} at={0.8} />
      <Tile icon={Trophy} x={34} y={256} at={0.7} size={54} blue />
    </Canvas>
  )
}

/** The report writes itself and goes out by e-mail. */
export function ReportsScene() {
  return (
    <Small>
      <path className={styles.track} d="M112 76H196" />
      <path className={styles.curve} d="M112 76H196" pathLength={1} data-build="draw" data-at="0.35" data-span="0.3" />
      <rect className={styles.paper} x="28" y="12" width="98" height="126" rx="12" />
      <Bar x={42} y={28} w={44} h={9} tone="navy" />
      {[26, 40, 34].map((h, i) => (
        <rect key={h} className={i === 1 ? styles.blue : styles.violet} x={44 + i * 23} y={92 - h} width="15" height={h} rx="4" data-build="grow" data-at={i * 0.1} data-span="0.25" />
      ))}
      <Bar x={42} y={104} w={70} at={0.2} />
      <Bar x={42} y={118} w={50} at={0.3} />
      <Tile icon={CalendarCheck2} x={160} y={76} at={0.2} size={40} blue />
      <Tile icon={MailCheck} x={236} y={76} at={0.6} size={74} />
      <Tick x={272} y={44} at={0.8} />
    </Small>
  )
}

/** The way of a visitor from the search to the order. */
export function JourneyScene() {
  const way = 'M44 106C78 106 70 48 104 48S140 106 174 106S212 48 252 48'
  return (
    <Small>
      <path className={styles.track} d={way} />
      <path className={styles.curve} d={way} pathLength={1} data-build="draw" data-at="0.05" data-span="0.7" />
      <Tile icon={UserRound} x={42} y={106} at={0} size={50} blue />
      <Tile icon={Search} x={106} y={48} at={0.2} size={46} />
      <Tile icon={FileText} x={176} y={106} at={0.4} size={46} blue />
      <Tile icon={ShoppingBag} x={250} y={48} at={0.65} size={58} />
      <Tick x={282} y={20} at={0.82} />
      <Bar x={20} y={140} w={44} />
      <Bar x={86} y={80} w={40} />
      <Bar x={156} y={138} w={40} />
      <Bar x={228} y={86} w={44} />
    </Small>
  )
}

/** Two versions of a page; one of them does better. */
export function AbTestScene() {
  return (
    <Small>
      <Page x={22} y={18} w={118} h={98}>
        <Bar x={12} y={32} w={60} h={9} tone="blueTint" />
        <Bar x={12} y={48} w={94} tone="soft" />
        <Bar x={12} y={62} w={74} tone="soft" />
        <Bar x={12} y={76} w={40} h={13} tone="blueTint" />
      </Page>
      <Page x={160} y={18} w={118} h={98}>
        <rect className={styles.violetSoft} x="60" y="30" width="46" height="38" rx="7" />
        <Bar x={12} y={32} w={40} h={9} tone="navy" />
        <Bar x={12} y={48} w={38} />
        <Bar x={12} y={76} w={94} h={13} tone="violet" />
      </Page>
      <Bar x={22} y={132} w={118} h={9} tone="white" />
      <Bar x={22} y={132} w={48} h={9} tone="blue" at={0.2} />
      <Bar x={160} y={132} w={118} h={9} tone="white" />
      <Bar x={160} y={132} w={98} h={9} tone="violet" at={0.3} />
      <Tick x={278} y={20} at={0.7} />
    </Small>
  )
}

/** Colours and settings change the page at once. */
export function CustomizeScene() {
  return (
    <Small>
      <Page x={96} y={14} w={184} h={122}>
        <rect className={styles.violet} x="12" y="32" width="160" height="38" rx="8" />
        <Bar x={24} y={44} w={60} h={8} tone="white" />
        {[12, 67, 122].map((x, i) => (
          <rect key={x} className={i === 1 ? styles.blueTint : styles.violetSoft} x={x} y="80" width="50" height="30" rx="7" />
        ))}
      </Page>
      <rect className={styles.paper} x="22" y="28" width="104" height="96" rx="13" />
      {[50, 76, 102].map((y, i) => (
        <g key={y}>
          <Bar x={36} y={y - 3} w={76} h={6} tone="soft" />
          <Bar x={36} y={y - 3} w={[52, 30, 62][i] ?? 0} h={6} tone={i === 1 ? 'blue' : 'violet'} at={0.1 + i * 0.12} />
          <circle className={i === 1 ? styles.blueDark : styles.violetDark} cx={36 + ([52, 30, 62][i] ?? 0)} cy={y} r="7" />
        </g>
      ))}
      <Tile icon={Palette} x={272} y={28} at={0.5} size={44} blue />
      <Tile icon={SlidersHorizontal} x={24} y={28} at={0.4} size={36} />
    </Small>
  )
}

/** Fourteen days to try it out, with somebody who helps. */
export function TrialScene() {
  return (
    <Canvas w={540} h={400}>
      <path className={styles.backdrop} d="M18 206C10 84 120 16 280 18C436 20 530 98 524 216C518 322 420 382 266 380C112 378 26 318 18 206Z" />
      <rect className={styles.paper} x="42" y="46" width="300" height="196" rx="18" />
      <path className={styles.violet} d="M42 88V64A18 18 0 0 1 60 46H324A18 18 0 0 1 342 64V88Z" />
      {[96, 192, 288].map(x => (
        <rect key={x} className={styles.navy} x={x - 5} y="34" width="10" height="26" rx="5" />
      ))}
      {Array.from({ length: 14 }, (_, i) => {
        const x = 58 + (i % 7) * 39
        const y = 106 + Math.floor(i / 7) * 60
        return (
          <g key={i}>
            <rect className={i % 2 ? styles.blueSoft : styles.violetSoft} x={x} y={y} width="33" height="48" rx="8" />
            <g data-build="pop" data-at={i * 0.045} data-span="0.12">
              <circle className={i % 2 ? styles.blueDark : styles.violet} cx={x + 16.5} cy={y + 24} r="11" />
              <path className={styles.markTick} d={`M${x + 12} ${y + 24}L${x + 15.5} ${y + 27.5}L${x + 21.5} ${y + 20.5}`} />
            </g>
          </g>
        )
      })}
      <Page x={64} y={262} w={196} h={100}>
        <Bar x={14} y={32} w={74} h={9} tone="navy" />
        {[14, 73, 132].map((x, i) => (
          <Product key={x} x={x} y={48} w={50} h={42} blue={i === 1} at={0.4 + i * 0.1} />
        ))}
      </Page>
      <Somebody who="noah" x={410} y={226} scale={1.24} />
      <rect className={styles.desk} x="14" y="362" width="512" height="14" rx="7" />
      <Tile icon={Headset} x={478} y={106} at={0.62} size={62} blue />
      <g data-build="move" data-x="-30" data-at="0.5" data-span="0.3">
        <MousePointer2 className={styles.pointer} x="236" y="330" size={32} strokeWidth={1.6} />
      </g>
    </Canvas>
  )
}
