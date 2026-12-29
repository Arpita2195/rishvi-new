import { ClipboardCheck, Printer, StickyNote } from 'lucide-react'
import { drawingStyles as flat, Tick, Tile } from '@/shared/components/ui/FlatDrawing'
import { Act } from '../../components/StoryDrawing'
import { AtDesk, Desk, Laptop, Parcel, Words } from '../parts'
import { At, CodeLines, LabelPrinter, OrderRow, Stage, stageStyles, Station, Status, Way } from './stage'

const OpenOrder = ({ w }: { w: number }) => (
  <>
    <rect className={stageStyles.sheet} width={w} height="112" rx="16" />
    <Words x={14} y={30} size={15} head>
      Open order
    </Words>
    <Act does="show" at={0.9}>
      <OrderRow y={44} w={w - 24} order="#1048" on />
    </Act>
    <Status
      x={w - 12}
      y={82}
      steps={[
        { name: 'New', tone: 'blue', at: 1.2 },
        { name: 'Ready', tone: 'strong', at: 3.2 },
      ]}
    />
  </>
)

/** The rule as code. The line that is running is marked. */
const Code = ({ w }: { w: number }) => (
  <>
    <rect className={flat.frame} width={w} height="196" rx="16" />
    {[18, 30, 42].map((x, i) => (
      <circle key={x} className={[flat.violet, flat.blue, flat.violetTint][i]} cx={x} cy="19" r="4" />
    ))}
    <Words x={16} y={52} size={15.5} tone="light" head>
      Macro (C#)
    </Words>
    {[2.4, 4, 5.8].map((at, i) => (
      <Act key={at} does="during" at={at} until={at + 1.2}>
        <rect className={flat.glow} x="8" y={92 + i * 26} width={w - 16} height="26" rx="7" />
      </Act>
    ))}
    <CodeLines x={16} y={84} gap={26} size={13.5} lines={['[foreach] (order [in] orders)', '  order.Status = {"Ready"};', '  Print(order.Label);', '  order.Note = {"Sent"};']} />
  </>
)

const results = [
  { label: 'Order updated', icon: ClipboardCheck, at: 3.2 },
  { label: 'Label printed', icon: Printer, at: 5 },
  { label: 'Note saved', icon: StickyNote, at: 6.7 },
]

const Result = ({ x, y, w, i }: { x: number; y: number; w: number; i: 0 | 1 | 2 }) => {
  const { label, icon, at } = results[i]
  return (
    <Station x={x} y={y} w={w} h={88} label={label} turn={[at, at + 0.9]}>
      <Tile icon={icon} x={w / 2} y={35} at={0} size={42} blue={i === 1} />
      <Act does="show" at={at}>
        <Tick x={w / 2 + 26} y={20} at={0} />
      </Act>
    </Station>
  )
}

/** A macro goes through an open order line by line: its status changes, its label is printed, a note is saved. */
export function MacrosScene() {
  return (
    <Stage wide={[600, 450]} phone={[360, 560]}>
      {narrow =>
        narrow ? (
          <>
            <At x={90} y={8}>
              <OpenOrder w={180} />
            </At>
            <Way d="M180 122V146" at={1.7} />
            <At x={42} y={146}>
              <Code w={276} />
            </At>
            <Way d="M96 342V364" at={2.8} />
            <Way d="M264 342V364" at={6.2} />
            <Result x={8} y={362} w={166} i={0} />
            <Result x={186} y={362} w={166} i={2} />
            <Result x={186} y={462} w={166} i={1} />
            <At x={34} y={460} scale={0.75}>
              <LabelPrinter at={4.4} />
            </At>
          </>
        ) : (
          <>
            <Way d="M156 78H186" at={1.7} />
            <Way d="M446 118H452C458 118 456 62 464 62" at={2.8} />
            <Way d="M446 142C456 142 456 158 464 158" at={4.5} />
            <Way d="M446 166H450C458 166 456 254 464 254" at={6.2} />
            <Way d="M206 220C206 262 142 252 124 290" at={4} />
            <At x={2} y={24}>
              <OpenOrder w={156} />
            </At>
            <At x={184} y={24}>
              <Code w={264} />
            </At>
            <Result x={462} y={14} w={138} i={0} />
            <Result x={462} y={112} w={138} i={1} />
            <Result x={462} y={210} w={138} i={2} />
            <AtDesk who="sam" x={316} y={426} scale={0.98} />
            <Desk x={20} y={424} w={560} />
            <Laptop x={316} y={426} w={88} />
            <At x={56} y={300}>
              <LabelPrinter at={4.4} />
            </At>
            <Parcel x={182} y={378} scale={0.88} blue />
            <Parcel x={424} y={362} scale={1.2} />
            <Parcel x={506} y={382} scale={0.8} blue />
          </>
        )
      }
    </Stage>
  )
}
