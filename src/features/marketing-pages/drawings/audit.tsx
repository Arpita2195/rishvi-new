import { BadgeCheck, Boxes, CalendarClock, ClipboardList, PackageCheck, ShoppingCart, Truck, Video } from 'lucide-react'
import { Portrait } from '@/shared/components/ui/People'
import { drawingStyles as styles, Bar, Canvas, Page, Somebody, Tick, Tile, Warning } from '@/shared/components/ui/FlatDrawing'

// The drawings of the Linnworks Efficiency Audit.

/** Somebody looks at an order workflow through a lens. The slow places are found and put right. */
export function AuditScene() {
  const slow = [[266, 104], [366, 104], [446, 160], [366, 216]] as const
  return (
    <Canvas w={540} h={400}>
      <path className={styles.backdrop} d="M18 206C10 84 120 16 280 18C436 20 530 98 524 216C518 322 420 382 266 380C112 378 26 318 18 206Z" />
      <Page x={150} y={34} w={360} h={250} />
      <path className={styles.track} d="M216 104H446V216H262" />
      <path className={styles.curve} d="M216 104H446V216H262" pathLength={1} data-build="draw" data-at="0" data-span="0.7" />
      <Tile icon={ShoppingCart} x={216} y={104} at={0} size={52} />
      <Tile icon={ClipboardList} x={316} y={104} at={0.04} size={52} blue />
      <Tile icon={Boxes} x={446} y={104} at={0.08} size={52} />
      <Tile icon={PackageCheck} x={446} y={216} at={0.12} size={52} blue />
      <Tile icon={Truck} x={292} y={216} at={0.16} size={52} />
      {slow.map(([x, y], i) => (
        <g key={i}>
          <Warning x={x} y={y} at={i * 0.06} />
          <Tick x={x} y={y} at={0.48 + i * 0.12} />
        </g>
      ))}

      {/* The report */}
      <rect className={styles.paper} x="344" y="262" width="168" height="104" rx="14" />
      <Bar x={360} y={280} w={74} h={9} tone="navy" />
      {[20, 32, 44, 56].map((h, i) => (
        <rect key={h} className={i % 2 ? styles.blue : styles.violet} x={362 + i * 24} y={354 - h} width="16" height={h} rx="4" data-build="grow" data-at={0.5 + i * 0.1} data-span="0.2" />
      ))}
      <Tick x={486} y={290} at={0.86} />

      <Somebody who="sam" x={100} y={232} scale={1.16} />
      <rect className={styles.desk} x="14" y="362" width="512" height="14" rx="7" />
      <path className={styles.handle} d="M262 246L226 282" />
      <circle className={styles.lens} cx="292" cy="216" r="42" />
      <path className={styles.sleeve} d="M158 344C184 344 200 322 214 300" stroke="#408ee3" />
      <circle cx="220" cy="291" r="12" fill="#c78c65" />
    </Canvas>
  )
}

/** The team with its badge. */
export function TeamScene() {
  return (
    <Canvas w={540} h={400}>
      <path className={styles.backdrop} d="M20 204C12 84 122 18 276 20C432 22 528 96 522 214C516 322 418 382 266 380C114 378 28 318 20 204Z" />
      <Page x={106} y={30} w={328} h={176}>
        {[34, 52, 74, 92, 112].map((h, i) => (
          <rect key={h} className={i % 2 ? styles.blueTint : styles.violetTint} x={150 + i * 32} y={156 - h} width="20" height={h} rx="5" data-build="grow" data-at={i * 0.1} data-span="0.3" />
        ))}
        <path className={styles.curve} d="M150 112C190 104 220 84 244 70S290 44 306 34" pathLength={1} data-build="draw" data-at="0.2" data-span="0.5" />
        <Bar x={20} y={44} w={92} h={10} tone="navy" />
        <Bar x={20} y={66} w={104} />
        <Bar x={20} y={82} w={78} />
      </Page>
      <Tile icon={BadgeCheck} x={156} y={166} at={0.4} size={64} />
      <Somebody who="lena" x={112} y={250} scale={1.05} />
      <Somebody who="noah" x={428} y={250} scale={1.05} />
      <Somebody who="maya" x={270} y={232} scale={1.2} />
      <rect className={styles.desk} x="14" y="366" width="512" height="14" rx="7" />
      <Tick x={434} y={36} at={0.7} />
    </Canvas>
  )
}

/** A call with the consultant, at a time that suits. */
export function CallScene() {
  return (
    <Canvas w={540} h={360}>
      <path className={styles.backdrop} d="M20 186C12 76 122 16 276 18C432 20 528 88 522 194C516 290 418 344 266 342C114 340 28 288 20 186Z" />
      <Page x={64} y={40} w={300} h={224}>
        <rect className={styles.blueSoft} x="14" y="34" width="272" height="150" rx="10" />
        <Portrait id="audit-call" who="lena" x={150} y={109} r={64} />
        <Tile icon={Video} x={150} y={202} at={0.1} size={34} />
        <circle className={styles.violetTint} cx="106" cy="202" r="11" />
        <circle className={styles.violetTint} cx="194" cy="202" r="11" />
      </Page>
      <g data-build="move" data-x="40" data-at="0.1" data-span="0.4">
        <rect className={styles.paper} x="326" y="92" width="164" height="214" rx="16" />
        <Bar x={344} y={112} w={84} h={10} tone="navy" />
        {[142, 180, 218].map((y, i) => (
          <g key={y}>
            <rect className={styles.violetSoft} x="344" y={y} width="128" height="26" rx="8" />
            <Bar x={354} y={y + 10} w={[84, 60, 98][i] ?? 0} tone={i === 1 ? 'blue' : 'violet'} at={0.36 + i * 0.12} />
          </g>
        ))}
        <rect className={styles.violet} x="344" y="260" width="128" height="28" rx="9" />
        <rect className={styles.white} x="376" y="271" width="64" height="6" rx="3" />
      </g>
      <Tile icon={CalendarClock} x={76} y={266} at={0.5} size={64} blue />
      <Tick x={484} y={98} at={0.8} />
    </Canvas>
  )
}
