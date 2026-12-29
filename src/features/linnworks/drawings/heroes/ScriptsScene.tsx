import { FileSpreadsheet } from 'lucide-react'
import { drawingStyles as flat, Tick, Tile } from '@/shared/components/ui/FlatDrawing'
import { Act } from '../../components/StoryDrawing'
import { AtDesk, Desk, Laptop, Pill, Words } from '../parts'
import { At, CodeLines, Stage, stageStyles, Way } from './stage'

const Query = () => (
  <>
    <rect className={flat.frame} width="252" height="150" rx="16" />
    <Words x={18} y={33} size={15.5} tone="light" head>
      Query type
    </Words>
    <Pill x={236} y={14} size={13.5} tone="strong" end>
      SQL
    </Pill>
    {[1, 1.8, 2.6].map((at, i) => (
      <Act key={at} does="during" at={at} until={at + 0.7}>
        <rect className={flat.glow} x="8" y={51 + i * 28} width="236" height="28" rx="7" />
      </Act>
    ))}
    <CodeLines x={18} y={70} gap={28} size={15} lines={['[SELECT] sku, stock', '[FROM] inventory', '[WHERE] stock < {10}']} />
  </>
)

const rows = [
  ['MUG-012', '8', 0.8],
  ['BAG-107', '3', 0.3],
  ['CUP-031', '6', 0.6],
  ['TEA-204', '4', 0.4],
] as const

/** The report: one row after the other comes in. */
const Report = () => (
  <>
    <rect className={stageStyles.sheet} width="286" height="216" rx="16" />
    <path className={flat.violet} d="M0 44V16A16 16 0 0 1 16 0H270A16 16 0 0 1 286 16V44Z" />
    <Words x={20} y={28} size={15} tone="light" head>
      SKU
    </Words>
    <Words x={126} y={28} size={15} tone="light" head>
      Stock
    </Words>
    {/* What stands there until the rows come in */}
    {rows.map(([sku], i) => (
      <g key={sku} className={flat.violetSoft}>
        <rect x="20" y={60 + i * 43} width={[74, 60, 68, 56][i]} height="11" rx="5.5" />
        <rect x="126" y={60 + i * 43} width="16" height="11" rx="5.5" />
        <rect x="158" y={60 + i * 43} width="110" height="11" rx="5.5" />
      </g>
    ))}
    {rows.map(([sku, stock, part], i) => (
      <Act key={sku} does="show" at={4.1 + i * 0.55}>
        <rect className={flat.white} x="12" y={47 + i * 43} width="262" height="36" />
        {i > 0 && <path className={stageStyles.rule} d={`M14 ${44 + i * 43}H272`} />}
        <Words x={20} y={71 + i * 43} size={15}>
          {sku}
        </Words>
        <Words x={126} y={71 + i * 43} size={15}>
          {stock}
        </Words>
        <rect className={flat.violetSoft} x="158" y={60 + i * 43} width="110" height="11" rx="5.5" />
        <rect className={i % 2 ? flat.blue : flat.violet} x="158" y={60 + i * 43} width={110 * part} height="11" rx="5.5" />
      </Act>
    ))}
  </>
)

/** The place where the stock is kept: three discs above each other. */
const Database = () => (
  <>
    {[64, 32, 0].map((y, i) => (
      <g key={y}>
        <path className={i % 2 ? flat.blue : flat.violet} d={`M0 ${y + 14}V${y + 36}A48 14 0 0 0 96 ${y + 36}V${y + 14}Z`} />
        <ellipse className={i % 2 ? flat.blueTint : flat.violetTint} cx="48" cy={y + 14} rx="48" ry="14" />
        <circle className={flat.white} cx="78" cy={y + 36} r="3.5" />
      </g>
    ))}
  </>
)

const Csv = () => (
  <Act does="move" at={7.3} y={-34}>
    <rect className={stageStyles.sheet} width="156" height="66" rx="15" />
    <Tile icon={FileSpreadsheet} x={36} y={33} at={0} size={44} blue />
    <Words x={67} y={38.5} size={15.5} head>
      CSV file
    </Words>
    <Tick x={150} y={8} at={0} />
  </Act>
)

/** A question to the stock, line by line, and the report that comes back as a file. */
export function ScriptsScene() {
  return (
    <Stage wide={[600, 440]} phone={[360, 590]}>
      {narrow =>
        narrow ? (
          <>
            <At x={54} y={10}>
              <Query />
            </At>
            <Way d="M180 160V194" at={3.4} />
            <At x={37} y={194}>
              <Report />
            </At>
            <Way d="M250 410V462" at={6.6} />
            <At x={60} y={462}>
              <Database />
            </At>
            <At x={184} y={476}>
              <Csv />
            </At>
          </>
        ) : (
          <>
            <Way d="M256 92C288 92 276 128 306 128" at={3.4} />
            <Way d="M470 250V320" at={6.6} />
            <Way d="M82 172V286" at={2.8} />
            <At x={6} y={24}>
              <Query />
            </At>
            <At x={306} y={36}>
              <Report />
            </At>
            <At x={34} y={286}>
              <Database />
            </At>
            <AtDesk who="noah" x={262} y={416} scale={1.12} />
            <Desk x={20} y={414} w={560} />
            <Laptop x={262} y={416} w={96} />
            <At x={400} y={320}>
              <Csv />
            </At>
          </>
        )
      }
    </Stage>
  )
}
