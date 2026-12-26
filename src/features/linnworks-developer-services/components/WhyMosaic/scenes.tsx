import type { ReactNode } from 'react'
import styles from './scenes.module.css'

/*
 * The six drawings of the mosaic, drawn finished. WhyMosaicMotion builds them on scroll (see addParts):
 * data-build is how a part comes in, data-at when (0 to 1) and data-span for how long.
 */

const WIDE = '0 0 400 320'
const NARROW = '0 0 440 210'

function Tick({ x, y, at, className = styles.tickDisc }: { x: number; y: number; at: number; className?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g data-build="pop" data-at={at} data-span={0.1}>
        <circle r="11" className={className} />
        <path d="M-4.6 .4 L-1.4 3.6 L4.8 -3.4" className={styles.tick} />
      </g>
    </g>
  )
}

/** A tile on the end of a cable. */
function Port({ x, y, at, children }: { x: number; y: number; at: number; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g data-build="pop" data-at={at} data-span={0.16}>
        <rect x="-34" y="-34" width="68" height="68" rx="18" className={styles.port} />
        <g className={styles.portIcon}>{children}</g>
      </g>
    </g>
  )
}

/** Four tools plug into one hub. */
export function Integrations() {
  const cables = [
    'M112 70 H150 C176 70 172 128 200 128',
    'M112 250 H150 C176 250 172 192 200 192',
    'M288 70 H250 C224 70 228 128 200 128',
    'M288 250 H250 C224 250 228 192 200 192',
  ]
  return (
    <svg viewBox={WIDE} className={styles.svg}>
      <defs>
        <linearGradient id="wm-hub" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5aa2f2" />
          <stop offset="1" stopColor="#8a5cf0" />
        </linearGradient>
      </defs>
      <circle cx="200" cy="160" r="104" className={styles.orbit} />
      <circle cx="200" cy="160" r="146" className={styles.orbit} />
      {cables.map((d, i) => (
        <g key={d}>
          <path d={d} className={styles.cableBed} />
          <path d={d} pathLength={1} className={styles.cable} data-build="draw" data-at={0.2 + i * 0.12} data-span={0.24} />
        </g>
      ))}
      <Port x={78} y={70} at={0}>
        <circle cy="-6" r="7" />
        <path d="M-13 14 C-13 2 13 2 13 14" />
      </Port>
      <Port x={322} y={70} at={0.08}>
        <ellipse cy="-10" rx="13" ry="5" />
        <path d="M-13 -10 V10 C-13 17 13 17 13 10 V-10 M-13 0 C-13 7 13 7 13 0" />
      </Port>
      <Port x={78} y={250} at={0.16}>
        <path d="M-5 -13 C-14 -13 -7 0 -15 0 C-7 0 -14 13 -5 13 M5 -13 C14 -13 7 0 15 0 C7 0 14 13 5 13" />
      </Port>
      <Port x={322} y={250} at={0.24}>
        <rect x="-15" y="-12" width="30" height="24" rx="4" />
        <path d="M-15 -4 H15 M-9 -8 h.01 M-4 -8 h.01" />
      </Port>
      <g data-build="pop" data-at={0.02} data-span={0.2}>
        <rect x="152" y="112" width="96" height="96" rx="26" className={styles.hubGlow} />
        <rect x="160" y="120" width="80" height="80" rx="22" fill="url(#wm-hub)" />
        <image href="/logo-icon-white.svg" x="178" y="138" width="44" height="44" />
      </g>
      {[
        [200, 120],
        [200, 200],
      ].map(([x, y]) => (
        <circle key={y} cx={x} cy={y} r="6" className={styles.socket} data-build="pop" data-at={0.62} data-span={0.12} />
      ))}
      {cables.map((d, i) => (
        <circle
          key={d}
          cx={i < 2 ? 112 : 288}
          cy={i % 2 ? 250 : 70}
          r="5"
          className={styles.plug}
          data-build="pop"
          data-at={0.2 + i * 0.12}
          data-span={0.08}
        />
      ))}
    </svg>
  )
}

/** Papers go through a machine: loose on the left, sorted and ticked on the right. */
export function Automation() {
  return (
    <svg viewBox={NARROW} className={styles.svg}>
      <defs>
        <linearGradient id="wm-machine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#408ee3" />
          <stop offset="1" stopColor="#7b4be0" />
        </linearGradient>
        <clipPath id="wm-before">
          <rect x="0" y="0" width="220" height="210" />
        </clipPath>
        <clipPath id="wm-after">
          <rect x="220" y="0" width="220" height="210" />
        </clipPath>
      </defs>
      <rect x="16" y="150" width="408" height="14" rx="7" className={styles.belt} />
      {[46, 104, 162, 220, 278, 336, 394].map((x) => (
        <circle key={x} cx={x} cy="157" r="3.4" className={styles.roller} />
      ))}
      <path d="M70 164 V196 M370 164 V196" className={styles.beltLeg} />
      <g clipPath="url(#wm-before)">
        <g data-build="move" data-x={-236} data-span={1}>
          {[-196, -132, -68, -4, 60].map((x, i) => (
            <g key={x} transform={`translate(${x + 214} 120) rotate(${i % 2 ? 9 : -8})`}>
              <rect x="-20" y="-28" width="40" height="52" rx="5" className={styles.looseDoc} />
              <path d="M-11 -15 H9 M-11 -5 H4 M-11 5 H11" className={styles.looseLine} />
            </g>
          ))}
        </g>
      </g>
      <g clipPath="url(#wm-after)">
        <g data-build="move" data-x={-236} data-span={1}>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${290 + i * 58} 122)`}>
              <rect x="-21" y="-28" width="42" height="56" rx="6" className={styles.doc} />
              <path d="M-12 -14 H12 M-12 -4 H12" className={styles.docLine} />
              <circle cy="13" r="8.5" className={styles.tickDisc} />
              <path d="M-3.6 13.3 L-1.1 15.8 L3.8 10.4" className={styles.tick} />
            </g>
          ))}
        </g>
      </g>
      <rect x="168" y="42" width="104" height="122" rx="20" fill="url(#wm-machine)" />
      <rect x="168" y="96" width="10" height="56" rx="4" className={styles.slot} />
      <rect x="262" y="96" width="10" height="56" rx="4" className={styles.slot} />
      <circle cx="220" cy="92" r="28" className={styles.machineFace} />
      <circle cx="220" cy="92" r="28" pathLength={1} transform="rotate(-90 220 92)" className={styles.machineRing} data-build="draw" data-span={1} />
      <path d="M223 74 L208 95 H219 L216 110 L232 88 H221Z" className={styles.bolt} />
      <path d="M196 136 H244" className={styles.machineLine} />
      <path d="M220 42 V28" className={styles.antenna} />
      <circle cx="220" cy="24" r="6" className={styles.lamp} data-build="pop" data-at={0.1} />
    </svg>
  )
}

/** A dashboard whose bars, line and ring fill up. */
export function Reporting() {
  return (
    <svg viewBox={NARROW} className={styles.svg}>
      <defs>
        <linearGradient id="wm-bar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7b4be0" />
          <stop offset="1" stopColor="#5aa2f2" />
        </linearGradient>
      </defs>
      <rect x="40" y="14" width="360" height="184" rx="16" className={styles.window} />
      <path d="M40 40 H400" className={styles.hairline} />
      <circle cx="58" cy="27" r="3.5" className={styles.dotA} />
      <circle cx="70" cy="27" r="3.5" className={styles.dotB} />
      <circle cx="82" cy="27" r="3.5" className={styles.dotC} />
      <path d="M62 78 H266 M62 116 H266 M62 154 H266" className={styles.gridLine} />
      {[52, 40, 68, 58, 88, 104].map((height, i) => (
        <rect
          key={i}
          x={68 + i * 34}
          y={180 - height}
          width="20"
          height={height}
          rx="5"
          fill="url(#wm-bar)"
          opacity={0.45 + i * 0.11}
          data-build="grow"
          data-at={i * 0.09}
          data-span={0.24}
        />
      ))}
      <path
        d="M78 112 C96 122 100 128 112 126 C130 122 132 98 146 96 C162 94 166 106 180 102 C196 98 200 78 214 74 C230 70 238 62 248 56"
        pathLength={1}
        className={styles.trend}
        data-build="draw"
        data-at={0.3}
        data-span={0.5}
      />
      <circle cx="248" cy="56" r="6" className={styles.trendEnd} data-build="pop" data-at={0.78} data-span={0.12} />
      <circle cx="334" cy="92" r="32" className={styles.ringBed} />
      <circle cx="334" cy="92" r="32" pathLength={1.39} transform="rotate(-90 334 92)" className={styles.ring} data-build="draw" data-at={0.2} data-span={0.6} />
      <circle cx="334" cy="92" r="17" className={styles.ringCore} />
      <rect x="296" y="146" width="76" height="8" rx="4" className={styles.meterBed} />
      <rect x="296" y="146" width="58" height="8" rx="4" className={styles.meterA} data-build="fill" data-at={0.4} data-span={0.4} />
      <rect x="296" y="166" width="76" height="8" rx="4" className={styles.meterBed} />
      <rect x="296" y="166" width="42" height="8" rx="4" className={styles.meterB} data-build="fill" data-at={0.5} data-span={0.4} />
    </svg>
  )
}

function Parcel({ x, y, size = 30 }: { x: number; y: number; size?: number }) {
  const s = size / 30
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -17 L16 -9 L0 -1 L-16 -9Z" className={styles.boxTop} />
      <path d="M-16 -9 L0 -1 V17 L-16 9Z" className={styles.boxLeft} />
      <path d="M16 -9 L0 -1 V17 L16 9Z" className={styles.boxRight} />
      <path d="M-8 -13 L8 -5 V0" className={styles.boxTape} />
    </g>
  )
}

function Shop({ y, at, children }: { y: number; at: number; children: ReactNode }) {
  return (
    <g transform={`translate(318 ${y})`}>
      <g data-build="pop" data-at={at} data-span={0.18}>
        <rect x="-52" y="-24" width="104" height="60" rx="8" className={styles.shop} />
        <path d="M-58 -38 H58 L62 -20 H-62Z" className={styles.awning} />
        {[-62, -31, 0, 31].map((x, i) => (
          <path key={x} d={`M${x} -20 h31 v5 a15.5 9 0 0 1 -31 0Z`} className={i % 2 ? styles.awningB : styles.awningA} />
        ))}
        <rect x="16" y="2" width="22" height="34" rx="3" className={styles.shopDoor} />
        <g className={styles.shopIcon}>{children}</g>
      </g>
    </g>
  )
}

/** One stock of parcels supplies three shops. */
export function Channels() {
  const roads = ['M146 150 C206 150 196 62 256 62', 'M146 166 H256', 'M146 182 C206 182 196 270 256 270']
  return (
    <svg viewBox={WIDE} className={styles.svg}>
      {roads.map((d, i) => (
        <g key={d}>
          <path d={d} className={styles.roadBed} />
          <path d={d} pathLength={1} className={styles.road} data-build="draw" data-at={0.15 + i * 0.2} data-span={0.24} />
        </g>
      ))}
      <rect x="20" y="92" width="126" height="148" rx="18" className={styles.stock} />
      {/* Behind the parcels on the shelf until they set off */}
      <g data-build="move" data-x={-130} data-y={83} data-at={0.2} data-span={0.26}>
        <Parcel x={238} y={62} size={24} />
      </g>
      <g data-build="move" data-x={-130} data-y={39} data-at={0.4} data-span={0.26}>
        <Parcel x={238} y={166} size={24} />
      </g>
      <g data-build="move" data-x={-130} data-y={-65} data-at={0.6} data-span={0.26}>
        <Parcel x={238} y={270} size={24} />
      </g>
      <path d="M34 164 H132 M34 224 H132" className={styles.shelf} />
      {[58, 108].map((x) => (
        <Parcel key={x} x={x} y={145} size={34} />
      ))}
      {[58, 108].map((x) => (
        <Parcel key={x} x={x} y={205} size={34} />
      ))}
      <Shop y={62} at={0.05}>
        <path d="M-38 8 H-12 L-15 24 H-35Z M-31 8 C-31 -2 -19 -2 -19 8" />
      </Shop>
      <Shop y={166} at={0.15}>
        <path d="M-37 2 H-24 L-10 16 L-22 28 L-37 14Z M-31 8 h.01" />
      </Shop>
      <Shop y={270} at={0.25}>
        <path d="M-40 4 H-35 L-31 20 H-14 L-10 8 H-34 M-28 27 h.01 M-17 27 h.01" />
      </Shop>
    </svg>
  )
}

function Story({ hair, coat, at }: { hair: string; coat: string; at: number }) {
  return (
    <>
      <rect x="-112" y="-42" width="224" height="84" rx="16" className={styles.card} />
      <circle cx="-72" cy="0" r="24" className={styles.portrait} />
      <path d="M-88 18 C-86 6 -58 6 -56 18 A24 24 0 0 1 -88 18Z" fill={coat} />
      <rect x="-76" y="0" width="8" height="10" rx="3" className={styles.neck} />
      <circle cx="-72" cy="-5" r="9" className={styles.face} />
      <path d="M-82 -5 C-83 -18 -61 -18 -62 -5 C-65 -9 -70 -11 -74 -10 C-78 -10 -80 -8 -82 -5Z" fill={hair} />
      <path d="M-32 -14 H46" className={styles.lineStrong} data-build="fill" data-at={at} data-span={0.12} />
      <path d="M-32 2 H66" className={styles.lineSoft} data-build="fill" data-at={at + 0.05} data-span={0.12} />
      <path d="M-32 17 H34" className={styles.lineSoft} data-build="fill" data-at={at + 0.1} data-span={0.12} />
      <Tick x={86} y={-16} at={at + 0.14} />
    </>
  )
}

/** Client stories pile up, sealed with a ribbon. */
export function TrackRecord() {
  return (
    <svg viewBox={WIDE} className={styles.svg}>
      <defs>
        <linearGradient id="wm-seal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#408ee3" />
          <stop offset="1" stopColor="#7b4be0" />
        </linearGradient>
      </defs>
      <path d="M64 40 V280" className={styles.yearsBed} />
      <path d="M64 40 V280" pathLength={1} className={styles.years} data-build="draw" data-span={0.85} />
      {[
        { y: 64, x: 206, hair: '#3a2a2e', coat: '#408ee3', at: 0.05 },
        { y: 160, x: 226, hair: '#7a4a2c', coat: '#6b3fd6', at: 0.3 },
        { y: 256, x: 206, hair: '#23243a', coat: '#2f6fc4', at: 0.55 },
      ].map(({ x, y, hair, coat, at }) => (
        <g key={y}>
          <circle cx="64" cy={y} r="8" className={styles.year} data-build="pop" data-at={at} data-span={0.1} />
          <g transform={`translate(${x} ${y})`}>
            <g data-build="move" data-x={260} data-at={at} data-span={0.22}>
              <Story hair={hair} coat={coat} at={at + 0.14} />
            </g>
          </g>
        </g>
      ))}
      <g transform="translate(22 14)">
        <g data-build="pop" data-at={0.82} data-span={0.18}>
          <path d="M322 236 L312 286 L334 272 L356 286 L346 236Z" className={styles.ribbon} />
          <circle cx="334" cy="222" r="34" fill="url(#wm-seal)" className={styles.seal} />
          <circle cx="334" cy="222" r="25" className={styles.sealRing} />
          <path d="M323 223 L331 231 L346 214" className={styles.sealTick} />
        </g>
      </g>
    </svg>
  )
}

/** Someone with a headset answers; the system stays healthy. */
export function Support() {
  return (
    <svg viewBox={NARROW} className={styles.svg}>
      <defs>
        <clipPath id="wm-person">
          <path d="M134 0 H306 V108 A86 86 0 0 1 134 108Z" />
        </clipPath>
      </defs>
      <circle cx="220" cy="108" r="86" className={styles.halo} />
      <circle cx="220" cy="108" r="94" pathLength={1} transform="rotate(-90 220 108)" className={styles.haloRing} data-build="draw" data-span={0.9} />
      <g clipPath="url(#wm-person)">
        <path d="M150 210 C150 158 180 146 206 142 H234 C260 146 290 158 290 210Z" className={styles.jacket} />
        <path d="M203 141 L220 168 L237 141 L231 136 H209Z" className={styles.shirt} />
        <path d="M209 118 H231 V142 C228 152 212 152 209 142Z" className={styles.neck} />
        <path d="M192 88 C186 40 254 40 248 88 C252 112 250 128 244 134 L236 120 H204 L196 134 C190 128 188 112 192 88Z" className={styles.hair} />
        <path d="M198 88 C198 64 242 64 242 88 V100 C242 118 230 128 220 128 C210 128 198 118 198 100Z" className={styles.face} />
        <path d="M196 92 C196 70 206 62 224 62 C238 62 245 74 244 92 C240 84 236 78 230 75 C222 82 206 84 196 92Z" className={styles.hair} />
        <path d="M207 93 C209 91 213 91 215 93 M225 93 C227 91 231 91 233 93" className={styles.brow} />
        <circle cx="211" cy="99" r="2" className={styles.eye} />
        <circle cx="229" cy="99" r="2" className={styles.eye} />
        <path d="M212 112 C216 117 224 117 228 112" className={styles.smile} />
        <path d="M192 92 C190 46 250 46 248 92" className={styles.headband} />
        <rect x="185" y="86" width="13" height="24" rx="6.5" className={styles.earpiece} />
        <rect x="242" y="86" width="13" height="24" rx="6.5" className={styles.earpiece} />
        <path d="M249 108 C249 120 240 124 230 123" className={styles.mic} />
        <circle cx="229" cy="123" r="3.4" className={styles.earpiece} />
      </g>
      <g data-build="pop" data-at={0.15} data-span={0.2}>
        <path d="M34 34 H124 A12 12 0 0 1 136 46 V78 L150 90 H34 A12 12 0 0 1 22 78 V46 A12 12 0 0 1 34 34Z" className={styles.bubble} />
        <path d="M40 54 H112 M40 70 H88" className={styles.bubbleLine} />
      </g>
      <g data-build="pop" data-at={0.4} data-span={0.2}>
        <path d="M316 88 H406 A12 12 0 0 1 418 100 V132 A12 12 0 0 1 406 144 H290 L304 132 V100 A12 12 0 0 1 316 88Z" className={styles.reply} />
        <path d="M322 108 H398 M322 124 H372" className={styles.replyLine} />
      </g>
      <g data-build="pop" data-at={0.66} data-span={0.2}>
        <path d="M92 122 L118 131 V150 C118 168 106 177 92 182 C78 177 66 168 66 150 V131Z" className={styles.shield} />
        <path d="M81 151 L89 159 L104 143" className={styles.sealTick} />
      </g>
    </svg>
  )
}
