import { Clock, Video } from 'lucide-react'
import { Bar, Canvas, drawingStyles as flat, Page, Somebody, Tick, Tile } from '@/shared/components/ui/FlatDrawing'

const days = Array.from({ length: 20 }, (_, i) => ({ x: 24 + (i % 5) * 45, y: 68 + Math.floor(i / 5) * 36, chosen: i === 12, free: i % 3 !== 1 }))

/** Somebody chooses a day in a calendar; beside it are the times of that day. */
export function BookingScene() {
  return (
    <Canvas w={540} h={330}>
      <path className={flat.backdrop} d="M20 172C12 70 122 14 276 16C432 18 528 82 522 180C516 268 418 318 266 316C114 314 28 266 20 172Z" />
      <Page x={186} y={26} w={262} h={228}>
        <Bar x={24} y={38} w={92} h={11} tone="navy" />
        <path className={flat.outline} d="M206 38L200 43.500L206 49M226 38L232 43.500L226 49" />
        {days.map(({ x, y, chosen, free }) => (
          <rect key={`${x}-${y}`} className={free ? flat.violetSoft : flat.blueSoft} x={x} y={y} width="35" height="27" rx="7" opacity={chosen ? 0.4 : 1} />
        ))}
        <g transform="translate(131.500 153.500)">
          <rect className={flat.violet} x="-20" y="-16" width="40" height="32" rx="9" data-build="pop" data-at="0.4" />
          <path className={flat.markTick} d="M-6 0L-1.500 5L7 -5" pathLength={1} data-build="draw" data-at="0.6" />
        </g>
      </Page>
      <g data-build="move" data-x="34" data-at="0.45" data-span="0.35">
        <rect className={flat.paper} x="404" y="128" width="112" height="146" rx="14" />
        {[146, 187, 228].map((y, i) => (
          <g key={y}>
            <rect className={i === 1 ? flat.violet : flat.violetSoft} x="418" y={y} width="84" height="30" rx="9" />
            <rect className={i === 1 ? flat.white : flat.violetTint} x="438" y={y + 12} width="44" height="7" rx="3.500" />
          </g>
        ))}
      </g>
      <Tick x={508} y={184} at={0.85} />
      <Tile icon={Clock} x={484} y={86} at={0.3} size={56} blue />
      <Tile icon={Video} x={70} y={92} at={0.2} size={52} />
      <Somebody who="lena" x={128} y={176} scale={1.16} />
      <rect className={flat.desk} x="24" y="300" width="492" height="14" rx="7" />
      <rect className={flat.frame} x="196" y="238" width="104" height="64" rx="8" />
      <circle className={flat.violetTint} cx="248" cy="270" r="7" />
      <rect className={flat.violetDark} x="184" y="296" width="128" height="7" rx="3.500" />
    </Canvas>
  )
}
