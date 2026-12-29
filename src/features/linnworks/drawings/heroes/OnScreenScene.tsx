import { CalendarDays, MousePointer2, Split, Tag } from 'lucide-react'
import { drawingStyles as flat, Page, Tick, Tile } from '@/shared/components/ui/FlatDrawing'
import { Act } from '../../components/StoryDrawing'
import { AtDesk, Desk, Laptop, Pill, Words } from '../parts'
import { At, OrderRow, Stage, Station, Status } from './stage'

const buttons = [
  { icon: CalendarDays, press: 1.5 },
  { icon: Split, press: 4.1 },
  { icon: Tag, press: 6.7 },
]

/** The open orders with three buttons above them. Each button changes one order. */
const Orders = ({ w }: { w: number }) => {
  const row = w - 24
  return (
    <Page x={0} y={0} w={w} h={236}>
      <Words x={16} y={53} size={16} head>
        Open Orders
      </Words>
      {buttons.map(({ icon, press }, i) => (
        <Act key={press} does="press" at={press}>
          <Tile icon={icon} x={w - 126 + i * 46} y={47} at={0} size={38} blue={i === 1} />
        </Act>
      ))}
      <OrderRow y={80} w={row} order="#1048" on>
        <Status
          x={row - 6}
          steps={[
            { name: '12 Dec', tone: 'white', at: 0.4 },
            { name: '14 Dec', tone: 'strong', at: 2 },
          ]}
        />
      </OrderRow>
      <OrderRow y={118} w={row} order="#1047">
        <Act does="during" at={0.4} until={4.6}>
          <Pill x={row - 6} y={4} size={13.5} tone="blue" end>
            2 parcels
          </Pill>
        </Act>
        <Act does="show" at={4.6}>
          <Pill x={row - 6} y={4} size={13.5} tone="strong" end>
            1 of 2
          </Pill>
        </Act>
      </OrderRow>
      <Act does="show" at={5}>
        <OrderRow y={156} w={row} order="#1047">
          <Pill x={row - 6} y={4} size={13.5} tone="strong" end>
            2 of 2
          </Pill>
        </OrderRow>
      </Act>
      {/* Makes room for the second half of the order above */}
      <Act does="slide" at={4.4} y={-38}>
        <OrderRow y={194} w={row} order="#1046">
          <Status
            x={row - 6}
            steps={[
              { name: 'cup red', tone: 'blue', at: 0.4 },
              { name: 'CUP-01', tone: 'strong', at: 7.2 },
            ]}
          />
        </OrderRow>
      </Act>
      {[0, 1, 2].map(i => (
        <Act key={i} does={i === 2 ? 'show' : 'during'} at={[0.8, 3.5, 6.1][i] ?? 0} until={[3.1, 5.7][i]}>
          <MousePointer2 className={flat.pointer} x={w - 124 + i * 46} y={52} size={30} strokeWidth={1.6} />
        </Act>
      ))}
    </Page>
  )
}

const results = [
  { label: 'Date changed', at: 2.3 },
  { label: 'Order split', at: 5 },
  { label: 'SKU renamed', at: 7.5 },
]

const Result = ({ x, y, w, i }: { x: number; y: number; w: number; i: 0 | 1 | 2 }) => {
  const { label, at } = results[i]
  return (
    <Station x={x} y={y} w={w} h={74} label={label} turn={[at, at + 0.8]}>
      <circle className={flat.violetSoft} cx={w / 2} cy="27" r="14" />
      <Act does="show" at={at}>
        <Tick x={w / 2} y={27} at={0} />
      </Act>
    </Station>
  )
}

/** Three buttons on the Linnworks screen, and the work that each one does at once. */
export function OnScreenScene() {
  return (
    <Stage wide={[600, 440]} phone={[360, 460]}>
      {narrow =>
        narrow ? (
          <>
            <At x={12} y={12}>
              <Orders w={336} />
            </At>
            <Result x={12} y={268} w={162} i={0} />
            <Result x={186} y={268} w={162} i={1} />
            <Result x={99} y={356} w={162} i={2} />
          </>
        ) : (
          <>
            <At x={150} y={14}>
              <Orders w={434} />
            </At>
            <AtDesk who="maya" x={92} y={416} scale={1.3} />
            <Desk x={6} y={414} w={588} />
            <Laptop x={92} y={416} w={112} />
            <Result x={184} y={292} w={130} i={0} />
            <Result x={324} y={292} w={130} i={1} />
            <Result x={464} y={292} w={130} i={2} />
          </>
        )
      }
    </Stage>
  )
}
