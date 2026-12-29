import { Boxes, ShoppingCart, Tags } from 'lucide-react'
import { drawingStyles as flat, Page, ShopFront, Tick, Tile } from '@/shared/components/ui/FlatDrawing'
import { Act } from '../../components/StoryDrawing'
import { AtDesk, Desk, Laptop, Parcel, Pill, Words } from '../parts'
import { At, Stage, stageStyles, Way } from './stage'

const shops = ['Bandcamp', 'Ecwid', 'Shopware']

/** A shop with its name and how many it has left. One is sold in the first shop, and all three know. */
const Shop = ({ x, y, i, scale, tag }: { x: number; y: number; i: number; scale: number; tag: number }) => {
  const w = 110 * scale
  const known = [1.9, 4.6, 4.9][i] ?? 0
  return (
    <At x={x} y={y}>
      <Act does="lift" at={i ? 4.5 : 0.9} until={i ? 5.3 : 1.9}>
        <ShopFront x={0} y={0} scale={scale} blue={i === 1} />
        <Words x={w / 2} y={92 * scale + 20} size={15} anchor="middle" head>
          {shops[i]}
        </Words>
        <g transform={`translate(${w / 2 + tag} -16)`}>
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
    <Stage wide={[600, 460]} phone={[520, 460]}>
      {narrow => {
        const scale = narrow ? 1.16 : 1.18
        const left = narrow ? 126 : 164
        return (
          <>
            <Way d={narrow ? 'M72 162C72 212 190 176 190 226' : 'M90 162C90 212 230 176 230 226'} at={2.2} />
            <Way d={narrow ? 'M259 226V162' : 'M300 226V162'} at={3.9} />
            <Way d={narrow ? 'M330 226C330 176 446 212 446 162' : 'M370 226C370 176 510 212 510 162'} at={4.2} />
            <path className={stageStyles.street} d={narrow ? 'M4 137H516' : 'M20 137H580'} />
            {(narrow ? [8, 195, 382] : [26, 236, 446]).map((x, i) => (
              <Shop key={x} x={x} y={24} i={i} scale={scale} tag={narrow ? 4 : 24} />
            ))}
            <AtDesk who="sam" x={narrow ? 66 : 82} y={440} scale={narrow ? 0.98 : 1.12} />
            <Desk x={narrow ? 0 : 6} y={438} w={narrow ? 520 : 588} />
            <Laptop x={narrow ? 66 : 82} y={440} w={narrow ? 86 : 92} />
            <Parcel x={narrow ? 442 : 478} y={384} scale={1.08} />
            <Parcel x={narrow ? 392 : 546} y={400} scale={0.78} blue />
            <Parcel x={narrow ? 450 : 486} y={340} scale={0.86} blue />
            <At x={left} y={226}>
              <Centre w={300} />
            </At>
            <path className={stageStyles.stand} d={`M${left + 126} 382H${left + 174}L${left + 182} 438H${left + 118}Z`} />
          </>
        )
      }}
    </Stage>
  )
}
