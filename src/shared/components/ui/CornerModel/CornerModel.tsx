import { cx } from '@/shared/lib/cx'
import styles from './CornerModel.module.css'
import { CornerModelMotion } from './CornerModelMotion'
import { models, type Corner, type Label, type Model, type ModelName } from './models'

/** From one line of text to the next. */
const LINE = 19

function Text({ step, lines, x, y }: Label) {
  const left = step ? x + 24 : x
  return (
    <>
      {step && (
        <>
          <circle className={styles.number} cx={x + 9} cy={y - 5} r="10" />
          <text className={styles.digit} x={x + 9} y={y - 0.5}>
            {step}
          </text>
        </>
      )}
      <text className={styles.label}>
        {lines.map((line, i) => (
          <tspan key={line} x={left} y={y + i * LINE}>
            {line}
          </tspan>
        ))}
      </text>
    </>
  )
}

/** A card with an icon: at the left, or in the corner where there is less room. */
function IconCard({ corner: { label, title, lines, icon: Icon }, w, h, small }: { corner: Corner; w: number; h: number; small: boolean }) {
  const narrow = w < 200
  const size = small ? 34 : 52
  const left = small ? 16 : 82
  // On the narrow cards "Accounting Software / ERP" takes two lines
  const rows = narrow ? lines.flatMap(line => (line.includes(' / ') ? [line.slice(0, line.indexOf(' ')), line.slice(line.indexOf(' ') + 1)] : line)) : lines
  const count = rows.length + Number(Boolean(label)) + Number(Boolean(title))
  let y = (h - count * LINE) / 2 + 15
  const next = () => (y += LINE) - LINE
  return (
    <>
      <rect className={styles.card} width={w} height={h} rx="16" />
      {Icon && (
        <g transform={small ? `translate(${w - size - 12} 12)` : `translate(16 ${(h - size) / 2})`}>
          <rect className={styles.tile} width={size} height={size} rx={size * 0.28} />
          <Icon className={styles.icon} x={size * 0.24} y={size * 0.24} size={size * 0.52} strokeWidth={2} />
        </g>
      )}
      <text>
        {label && (
          <tspan className={styles.corner} x={left} y={next()}>
            {label}
          </tspan>
        )}
        {title && (
          <tspan className={styles.title} x={left} y={next()}>
            {title}
          </tspan>
        )}
        {rows.map(row => (
          <tspan key={row} className={styles.line} x={left} y={next()}>
            {row}
          </tspan>
        ))}
      </text>
    </>
  )
}

/** A card with a coloured head and its tasks below. */
function HeadCard({ corner: { label, title, lines }, w, h, small }: { corner: Corner; w: number; h: number; small: boolean }) {
  const head = small ? 56 : 62
  const row = (h - head - 10) / lines.length
  return (
    <>
      <rect className={cx(styles.card, styles.tinted)} width={w} height={h} rx="16" />
      <path className={styles.tile} d={`M0 ${head}V16A16 16 0 0 1 16 0H${w - 16}A16 16 0 0 1 ${w} 16V${head}Z`} />
      <text className={styles.onTile}>
        <tspan className={styles.corner} x="18" y={small ? 21 : 24}>
          {label}
        </tspan>
        <tspan className={styles.title} x="18" y={small ? 43 : 48}>
          {title}
        </tspan>
      </text>
      {lines.map((line, i) => {
        const y = head + 5 + row * (i + 0.5)
        return (
          <g key={line}>
            <path className={styles.tick} d={`M19 ${y}L23 ${y + 4}L30 ${y - 4}`} />
            <text className={styles.line} x="40" y={y + 5}>
              {line}
            </text>
          </g>
        )
      })}
    </>
  )
}

function Drawing({ name, size }: { name: ModelName; size: 'wide' | 'tall' }) {
  const { corners, dashed, [size]: layout }: Model = models[name]
  const { width, height, places, ways, notes = [] } = layout
  const arrow = `corner-model-${name}-${size}`
  const small = size === 'tall'
  return (
    <svg className={styles[size]} viewBox={`0 0 ${width} ${height}`} focusable="false" data-motion="model">
      <defs>
        <marker id={arrow} viewBox="0 0 10 10" refX="1" refY="5" markerWidth="4.600" markerHeight="4.600" orient="auto-start-reverse">
          <path className={styles.arrow} d="M0 0L10 5L0 10Z" />
        </marker>
      </defs>
      {ways.map(({ d, both, label, trip = d, to }) => (
        <g key={d} className={styles.way} data-motion={to === undefined ? undefined : 'way'} data-to={to}>
          <path className={cx(styles.route, dashed && styles.dashed)} d={d} markerEnd={`url(#${arrow})`} markerStart={both ? `url(#${arrow})` : undefined} />
          {to !== undefined && <path d={trip} fill="none" data-motion="trip" />}
          {label && <Text {...label} />}
        </g>
      ))}
      {notes.map(note => (
        <Text key={note.y} {...note} />
      ))}
      {/* The document that travels; only there while it moves */}
      <g className={styles.document} data-motion="document">
        <rect x="-13" y="-16" width="26" height="32" rx="5" />
        <path d="M-7 -8H3M-7 -1H7M-7 6H7" />
      </g>
      {corners.map((corner, i) => {
        const [x, y, w, h] = places[i] ?? [0, 0, 0, 0]
        const Card = corner.icon ? IconCard : HeadCard
        return (
          <g key={i} className={cx(styles.node, styles[corner.tone ?? 'violet'])} transform={`translate(${x} ${y})`} data-motion="corner">
            <Card corner={corner} w={w} h={h} small={small} />
          </g>
        )
      })}
    </svg>
  )
}

/** How an e-invoice goes from corner to corner. A document takes the ways one after the other. */
export function CornerModel({ name }: { name: ModelName }) {
  const { title, steps } = models[name]
  return (
    <CornerModelMotion className={styles.model}>
      <div className={styles.words}>
        <p>{title}</p>
        <ol>
          {steps.map(step => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
      <div aria-hidden="true">
        <Drawing name={name} size="wide" />
        <Drawing name={name} size="tall" />
      </div>
    </CornerModelMotion>
  )
}
