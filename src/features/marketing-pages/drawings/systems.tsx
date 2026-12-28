import { Calculator, Cog } from 'lucide-react'
import type { ReactNode } from 'react'
import { Portrait } from '@/shared/components/ui/People'
import { drawingStyles as styles, Bar, Invoice } from '@/shared/components/ui/FlatDrawing'

// Pictures of the live E-Invoicing pages, drawn in our style with the same parts, words and lines.

/** The logos in public/software-logos/, from the top of the arc to its end; w and h fit a tile of 66. */
const software = [
  { file: 'tally', w: 54, h: 28 },
  { file: 'xero', w: 40, h: 40 },
  { file: 'shopify', w: 37, h: 42 },
  { file: 'odoo', w: 54, h: 26 },
  { file: 'iris', w: 54, h: 17 },
  { file: 'software', w: 36, h: 36 },
  { file: 'quickbooks', w: 40, h: 40 },
  { file: 'sage', w: 52, h: 28 },
]
const results = ['VAT Validation', 'Invoice Processing', 'Document Archiving', 'Data Synchronization']

const round = (value: number) => Math.round(value * 10) / 10

function Logo({ index, x, y, at = index * 0.03 }: { index: number; x: number; y: number; at?: number }) {
  const logo = software[index]
  if (!logo) return null
  const { file, w, h } = logo
  return (
    <g transform={`translate(${x} ${y})`}>
      <g data-build="pop" data-at={at} data-span="0.16">
        <rect className={styles.paper} x="-33" y="-33" width="66" height="66" rx="17" />
        <image href={`/software-logos/${file}.webp`} x={-w / 2} y={-h / 2} width={w} height={h} />
      </g>
    </g>
  )
}

/** The logo of the company in a double ring. */
function Ring({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle className={styles.ring} r="92" />
      <circle className={styles.ringLine} r="81" />
      <image href="/logo-icon.svg" x="-41" y="-62" width="82" height="82" />
      {/* Only the letters of the logo */}
      <svg x="-52" y="24" width="104" height="38" viewBox="105 14 176 65">
        <image href="/logo.svg" width="280.559" height="93.327" />
      </svg>
    </g>
  )
}

/** A small invoice on its way; dx and dy are where it comes from. */
function Letter({ x, y, dx = 0, dy = 0, at, span = 0.3, blue }: { x: number; y: number; dx?: number; dy?: number; at: number; span?: number; blue?: boolean }) {
  return (
    <g data-build="move" data-x={dx} data-y={dy} data-at={at} data-span={span}>
      <Invoice x={x - 10.5} y={y - 13.6} scale={0.35} blue={blue} />
    </g>
  )
}

function WideHub() {
  const hub = { x: 232, y: 216 }
  // From just right of the top, over the left side, to just right of the foot
  const places = software.map((_, i) => {
    const angle = ((78 + (i * 204) / 7) * Math.PI) / 180
    const on = (r: number) => ({ x: round(hub.x + r * Math.cos(angle)), y: round(hub.y - r * Math.sin(angle)) })
    return { logo: on(168), start: on(136), end: on(94), letter: on(114) }
  })
  return (
    <svg className={`${styles.drawing} ${styles.wideOnly}`} viewBox="0 0 640 432" focusable="false">
      <circle className={styles.backdrop} cx={hub.x} cy={hub.y} r="150" />
      {places.map(({ start, end }, i) => (
        <path key={i} className={styles.dashes} d={`M${start.x} ${start.y}L${end.x} ${end.y}`} />
      ))}
      <Ring {...hub} />
      {places.map(({ start, letter }, i) =>
        i % 2 ? (
          <Letter key={i} {...letter} dx={round(start.x - letter.x)} dy={round(start.y - letter.y)} at={0.22 + i * 0.02} blue={i % 4 === 1} />
        ) : null,
      )}
      {places.map(({ logo }, i) => (
        <Logo key={i} index={i} {...logo} />
      ))}
      {results.map((label, i) => {
        const y = 48 + i * 112
        const bend = i < 2 ? 24 : -24
        return (
          <g key={label}>
            <path
              className={styles.curve}
              d={`M324 216H346Q370 216 370 ${216 - bend}V${y + bend}Q370 ${y} 394 ${y}H402`}
              pathLength={1}
              data-build="draw"
              data-at="0.36"
              data-span="0.3"
            />
            <g data-build="move" data-x="16" data-at={0.5 + i * 0.09} data-span="0.2">
              <rect className={styles.paper} x="402" y={y - 29} width="237" height="58" rx="15" />
            </g>
            <text className={styles.words} x="454" y={y + 6}>
              {label}
            </text>
            <g transform={`translate(430 ${y})`}>
              <circle className={styles.violetSoft} r="13" />
              <g data-build="pop" data-at={0.58 + i * 0.1} data-span="0.14">
                <circle className={i % 2 ? styles.blueDark : styles.violet} r="13" />
                <path className={styles.markTick} d="M-5 0L-1.500 4L5.500 -4" />
              </g>
            </g>
          </g>
        )
      })}
    </svg>
  )
}

/** For phones: the logos above the ring, the results below it. */
function TallHub() {
  const places = software.map((_, i) => ({ x: [46, 135, 225, 314][i % 4] ?? 0, y: (i < 4 ? 40 : 118) + (i % 4 === 0 || i % 4 === 3 ? 12 : 0) }))
  return (
    <svg className={`${styles.drawing} ${styles.tallOnly}`} viewBox="0 0 360 520" focusable="false">
      <circle className={styles.backdrop} cx="180" cy="264" r="128" />
      {[
        [79, 163, 116, 198],
        [144, 151, 152, 174],
        [216, 151, 208, 174],
        [281, 163, 244, 198],
      ].map(([x1, y1, x2, y2]) => (
        <path key={x1} className={styles.dashes} d={`M${x1} ${y1}L${x2} ${y2}`} />
      ))}
      <Ring x={180} y={264} />
      <Letter x={98} y={181} dx={-18} dy={-18} at={0.24} />
      <Letter x={262} y={181} dx={18} dy={-18} at={0.3} blue />
      {places.map((place, i) => (
        <Logo key={i} index={i} {...place} />
      ))}
      {results.map((label, i) => {
        const left = i % 2 === 0
        const y = i < 2 ? 418 : 484
        const edge = left ? 169 : 191
        return (
          <g key={label}>
            <path
              className={styles.curve}
              d={`M180 356V${y - 10}Q180 ${y} ${edge} ${y}`}
              pathLength={1}
              data-build="draw"
              data-at="0.36"
              data-span="0.3"
            />
            <rect className={styles.paper} x={left ? 1 : 191} y={y - 25} width="168" height="50" rx="13" />
            <text className={styles.words} x={left ? 85 : 275} y={y + 5.5} textAnchor="middle">
              {label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

/** Both E-Invoicing pages: the software that Rishvi joins, and what happens with the invoices. */
export function SoftwareHubScene() {
  return (
    <>
      <WideHub />
      <TallHub />
    </>
  )
}

function Plate({ x, y, size = 118, at, children }: { x: number; y: number; size?: number; at: number; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g data-build="pop" data-at={at} data-span="0.2">
        <rect className={styles.paper} x={-size / 2} y={-size / 2} width={size} height={size} rx="26" />
        {children}
      </g>
    </g>
  )
}

function Gear({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <>
      <circle className={styles.violet} cx={x} cy={y} r={r} />
      <Cog className={styles.iconLight} x={x - r * 0.68} y={y - r * 0.68} size={r * 1.36} strokeWidth={2.2} />
    </>
  )
}

/** UAE: the systems of a business, joined in one place: accounting, invoices, ERP and people. */
export function UaeNetworkScene() {
  return (
    <svg className={styles.drawing} viewBox="0 0 560 464" focusable="false">
      <path className={styles.backdrop} d="M14 240C4 94 128 14 290 16C452 18 556 108 548 250C540 380 432 454 270 452C112 450 24 380 14 240Z" />
      <path className={styles.dashes} d="M278 64H490M278 240H490M70 240H278M278 64V240M278 240V400H490" />

      {/* Accounting */}
      <Plate x={70} y={240} at={0}>
        <rect className={styles.frame} x="-46" y="-42" width="76" height="56" rx="8" />
        <rect className={styles.white} x="-41" y="-37" width="66" height="46" rx="4" />
        <circle className={styles.violetTint} cx="-23" cy="-14" r="14" />
        <path className={styles.violet} d="M-23 -14V-28A14 14 0 0 1 -9 -14Z" />
        <circle className={styles.white} cx="-23" cy="-14" r="6" />
        <text className={styles.money} x="13" y="-10" textAnchor="middle">
          $
        </text>
        <rect className={styles.navy} x="-16" y="14" width="16" height="12" />
        <rect className={styles.navy} x="-28" y="24" width="38" height="6" rx="3" />
        <rect className={styles.blueDark} x="0" y="-4" width="46" height="50" rx="9" />
        <Calculator className={styles.iconLight} x="8" y="6" size={30} strokeWidth={2} />
      </Plate>

      {/* An invoice on a laptop */}
      <Plate x={278} y={64} at={0.12}>
        <rect className={styles.frame} x="-40" y="-26" width="80" height="54" rx="7" />
        <rect className={styles.blueSoft} x="-35" y="-21" width="70" height="46" rx="4" />
        <Invoice x={-22} y={-46} scale={0.86} />
        <path className={styles.navy} d="M-50 28H50V32A9 9 0 0 1 41 41H-41A9 9 0 0 1 -50 32Z" />
        <rect className={styles.violetTint} x="-10" y="28" width="20" height="5" rx="2.500" />
      </Plate>

      {/* ERP */}
      <Plate x={490} y={64} at={0.24}>
        {[-20, 6, 32].map(x => (
          <g key={x}>
            <path className={styles.connection} d={`M${x} -40V40`} />
            <circle className={styles.blue} cx={x} cy="-41" r="6" />
            <circle className={styles.blue} cx={x} cy="41" r="6" />
          </g>
        ))}
        <rect className={styles.frame} x="-24" y="-23" width="72" height="46" rx="10" />
        <text className={styles.chip} x="20" y="7" textAnchor="middle">
          ERP
        </text>
        <circle className={styles.white} cx="-27" r="23" />
        <Gear x={-27} y={0} r={20} />
      </Plate>

      {/* An invoice on a tablet */}
      <Plate x={490} y={240} at={0.3}>
        <rect className={styles.frame} x="-46" y="-12" width="92" height="56" rx="10" />
        <rect className={styles.blueSoft} x="-37" y="-5" width="74" height="42" rx="4" />
        <Invoice x={-24} y={-46} scale={0.82} blue />
        <Bar x={-28} y={26} w={56} h={5} tone="blue" />
        <circle className={styles.violetTint} cx="-40" cy="-32" r="5" />
        <circle className={styles.blueTint} cx="42" cy="-36" r="6" />
        <circle className={styles.violet} cx="38" cy="-20" r="3" />
      </Plate>

      {/* People who work together */}
      <Plate x={490} y={400} at={0.36}>
        <path className={styles.connection} d="M0 -22L-27 24M0 -22L27 24M-27 24H27" />
        <Portrait id="uae-net-sam" who="sam" x={0} y={-24} r={23} />
        <Portrait id="uae-net-lena" who="lena" x={-28} y={24} r={21} />
        <Portrait id="uae-net-noah" who="noah" x={28} y={24} r={21} />
      </Plate>

      {/* The system that everybody shares */}
      <Plate x={278} y={240} size={152} at={0.05}>
        <circle className={styles.circuit} r="52" />
        <rect className={styles.frame} x="-31" y="-26" width="62" height="42" rx="7" />
        <Gear x={0} y={-5} r={15} />
        <rect className={styles.navy} x="-6" y="16" width="12" height="9" />
        <rect className={styles.navy} x="-17" y="23" width="34" height="5" rx="2.500" />
        <Portrait id="uae-hub-maya" who="maya" x={-46} y={-46} r={20} />
        <Portrait id="uae-hub-sam" who="sam" x={46} y={-46} r={20} />
        <Portrait id="uae-hub-noah" who="noah" x={46} y={46} r={20} />
        <Portrait id="uae-hub-lena" who="lena" x={-46} y={46} r={20} />
      </Plate>

      <Letter x={166} y={240} dx={-34} at={0.3} span={0.45} />
      <Letter x={278} y={144} dy={-12} at={0.35} span={0.4} blue />
      <Letter x={384} y={64} dx={-44} at={0.4} span={0.45} />
      <Letter x={394} y={240} dx={-36} at={0.45} span={0.45} blue />
      <Letter x={366} y={400} dx={-74} at={0.5} span={0.5} />
    </svg>
  )
}

/** Where the logos stand on the two arcs: degrees from the right, so 90 is the top. */
const orbits = {
  outer: [
    { file: 'quickbooks', angle: 145 },
    { file: 'software', angle: 90 },
    { file: 'shopify', angle: 35 },
  ],
  inner: [
    { file: 'sage', angle: 155 },
    { file: 'xero', angle: 119 },
    { file: 'odoo', angle: 61 },
    { file: 'tally', angle: 25 },
  ],
}

interface OrbitsProps {
  className?: string
  width: number
  height: number
  /** Height of the middle of the arcs. */
  y: number
  outer: number
  inner: number
  /** Middle and size of our own mark. */
  mark: { y: number; r: number }
  tile: number
}

function Orbits({ className, width, height, y, outer, inner, mark, tile }: OrbitsProps) {
  const x = width / 2
  const radius = { outer, inner }
  return (
    <svg className={`${styles.drawing} ${styles.cut} ${className}`} viewBox={`0 0 ${width} ${height}`} focusable="false">
      <circle className={styles.halo} cx={x} cy={y} r={outer} opacity="0.5" />
      <circle className={styles.halo} cx={x} cy={y} r={inner} opacity="0.7" />
      {[outer, inner].map(r => (
        <circle key={r} className={styles.orbit} cx={x} cy={y} r={r} />
      ))}
      <g transform={`translate(${x} ${mark.y})`}>
        <circle className={styles.paper} r={mark.r} />
        <image href="/logo-icon.svg" x={-mark.r * 0.74} y={-mark.r * 0.74} width={mark.r * 1.48} height={mark.r * 1.48} />
      </g>
      {(['outer', 'inner'] as const).map(name => (
        <g key={name} transform={`translate(${x} ${y})`}>
          <g className={name === 'outer' ? styles.glide : styles.glideBack}>
            {orbits[name].map(({ file, angle }, i) => {
              const rad = (angle * Math.PI) / 180
              return (
                <g key={file} transform={`translate(${round(radius[name] * Math.cos(rad))} ${round(-radius[name] * Math.sin(rad))}) scale(${tile / 66})`}>
                  {/* Turns the other way, so the logo stays upright */}
                  <g className={styles.upright}>
                    <Logo index={software.findIndex(logo => logo.file === file)} at={i * 0.1} x={0} y={0} />
                  </g>
                </g>
              )
            })}
          </g>
        </g>
      ))}
    </svg>
  )
}

/** UK: the software around our mark, on two arcs that rise from the lower edge of the banner. */
export function OrbitScene() {
  return (
    <>
      <Orbits className={styles.wideOnly} width={720} height={306} y={340} outer={300} inner={205} mark={{ y: 236, r: 58 }} tile={64} />
      <Orbits className={styles.tallOnly} width={380} height={222} y={204} outer={172} inner={112} mark={{ y: 176, r: 36 }} tile={46} />
    </>
  )
}
