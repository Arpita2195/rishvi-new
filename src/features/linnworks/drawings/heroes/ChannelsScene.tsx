import { Boxes, ShoppingCart, Tags } from 'lucide-react'
import { drawingStyles as flat, Page, ShopFront, Tick, Tile } from '@/shared/components/ui/FlatDrawing'
import { Act } from '../../components/StoryDrawing'
import { AtDesk, Desk, Laptop, Parcel, Pill, Words } from '../parts'
import { At, Stage, stageStyles, Way } from './stage'

const shops = ['Bandcamp', 'Ecwid', 'Shopware']

/** A shop with its name and how many it has left. One is sold in the first shop, and all three know. */
const Shop = ({ x, y, i, scale }: { x: number; y: number; i: number; scale: number }) => {
  const w = 110 * scale
  const known = [1.9, 4.6, 4.9][i] ?? 0
  return (
    <At x={x} y={y}>
      <Act does="lift" at={i ? 4.5 : 0.9} until={i ? 5.3 : 1.9}>
        <ShopFront x={0} y={0} scale={scale} blue={i === 1} />
        <Words x={w / 2} y={92 * scale + 20} size={15} anchor="middle" head>
          {shops[i]}
        </Words>
        <g transform={`translate(${w / 2 + (scale > 1 ? 24 : -8)} -16)`}>
          <Act does="during" at={0.4} until={known}>
            <Pill x={0} y={0} size={14} tone="white">
              8 left
            </Pill>
          </Act>
          <Act does="show" at={known}>
            <Pill x={0} y={0} size={14} tone="strong">
              7 left
            </Pill>
          </Act>
        </g>
      </Act>
    </At>
  )
}

const kept = [
  { label: 'Orders', icon: ShoppingCart, at: 3 },
  { label: 'Stock', icon: Boxes, at: 3.8 },
  { label: 'Prices', icon: Tags, at: 6.4 },
]

/** What Linnworks keeps the same everywhere. */
const Centre = ({ w }: { w: number }) => (
  <Page x={0} y={0} w={w} h={156}>
    <Words x={16} y={46} size={16} head>
      Linnworks
    </Words>
    {kept.map(({ label, icon, at }, i) => {
      const middle = (w / 3) * (i + 0.5)
      return (
        <g key={label}>
          <rect className={flat.violetSoft} x={middle - w / 6 + 8} y="60" width={w / 3 - 16} height="84" rx="12" />
          <Tile icon={icon} x={middle} y={90} at={0} size={42} blue={i === 1} />
          <Words x={middle} y={134} size={14.5} anchor="middle">
            {label}
          </Words>
          <Act does="show" at={at}>
            <Tick x={middle + 25} y={74} at={0} />
          </Act>
        </g>
      )
    })}
  </Page>
)

/** Somebody buys in one shop. Linnworks takes the order and tells the other shops how many are left. */
export function ChannelsScene() {
  return (
    <Stage wide={[600, 460]} phone={[360, 470]}>
      {narrow =>
        narrow ? (
          <>
            {[62, 180, 298].map((x, i) => (
              <Way key={x} d={i === 1 ? 'M180 158V206' : `M${x} 158C${x} 186 180 170 180 206`} at={i ? 4 : 2.2} />
            ))}
            {[14, 132, 250].map((x, i) => (
              <Shop key={x} x={x} y={34} i={i} scale={0.84} />
            ))}
            <At x={24} y={206}>
              <Centre w={312} />
            </At>
            <At x={0} y={438}>
              <Desk x={20} y={0} w={320} />
              <Parcel x={70} y={-54} scale={1.04} />
              <Parcel x={146} y={-46} scale={0.88} blue />
              <Parcel x={210} y={-62} scale={1.2} />
            </At>
          </>
        ) : (
          <>
            <Way d="M90 162C90 212 230 176 230 226" at={2.2} />
            <Way d="M300 226V162" at={3.9} />
            <Way d="M370 226C370 176 510 212 510 162" at={4.2} />
            <path className={stageStyles.street} d="M20 137H580" />
            {[26, 236, 446].map((x, i) => (
              <Shop key={x} x={x} y={24} i={i} scale={1.18} />
            ))}
            <AtDesk who="sam" x={82} y={440} scale={1.12} />
            <Desk x={6} y={438} w={588} />
            <Laptop x={82} y={440} w={92} />
            <Parcel x={478} y={384} scale={1.08} />
            <Parcel x={546} y={400} scale={0.78} blue />
            <Parcel x={486} y={340} scale={0.86} blue />
            <At x={164} y={226}>
              <Centre w={300} />
            </At>
            <path className={stageStyles.stand} d="M290 382H338L346 438H282Z" />
          </>
        )
      }
    </Stage>
  )
}
