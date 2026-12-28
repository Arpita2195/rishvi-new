import { Check, CodeXml, GitBranch } from 'lucide-react'
import { cx } from '@/shared/lib/cx'
import { people, Person } from '@/shared/components/ui/People'
import styles from './TeamScene.module.css'

/** The code on the big screen: where a line starts, and the widths of its words. */
const code = [
  { x: 0, words: [38, 62] },
  { x: 14, words: [54, 30, 40] },
  { x: 14, words: [28, 66] },
  { x: 28, words: [46, 34] },
  { x: 28, words: [60, 24] },
  { x: 14, words: [34] },
]
const colours = [styles.violet, styles.pale, styles.blue]

const tiles = [
  { icon: CodeXml, x: 62, y: 128, from: -46, at: 0.3 },
  { icon: Check, x: 538, y: 96, from: 46, at: 0.45 },
  { icon: GitBranch, x: 556, y: 206, from: 46, at: 0.6 },
]

/** Two developers at one desk, with their work on the screen behind them. */
export function TeamScene() {
  return (
    <svg className={styles.scene} viewBox="0 0 600 440" focusable="false">
      <defs>
        <linearGradient id="team-tick" x1="0" y1="0" x2="1" y2="1">
          <stop className={styles.from} />
          <stop className={styles.to} offset="1" />
        </linearGradient>
      </defs>
      <circle className={styles.disc} cx="300" cy="222" r="200" />
      <ellipse className={styles.floor} cx="300" cy="430" rx="230" ry="8" />

      {/* The screen on the wall */}
      <rect className={styles.screen} x="138" y="22" width="324" height="206" rx="16" />
      <path className={styles.bar} d="M138 38A16 16 0 0 1 154 22H446A16 16 0 0 1 462 38V46H138Z" />
      {[154, 166, 178].map(x => (
        <circle key={x} className={styles.dot} cx={x} cy="34" r="3.2" />
      ))}
      {code.map(({ x, words }, line) => {
        let next = 162 + x
        return words.map((width, word) => {
          const left = next
          next += width + 8
          return (
            <rect
              key={`${line}-${word}`}
              className={colours[(line + word) % 3]}
              x={left}
              y={64 + line * 20}
              width={width}
              height="8"
              rx="4"
              data-build="fill"
              data-at={(line * 0.11 + word * 0.04).toFixed(2)}
              data-span="0.12"
            />
          )
        })
      })}
      {/* What the code makes: a small page */}
      <g data-build="pop" data-at="0.35" data-span="0.25">
        <rect className={styles.page} x="354" y="62" width="88" height="104" rx="9" />
        <rect className={styles.pageTop} x="364" y="72" width="68" height="30" rx="5" />
        <path className={styles.pageLine} d="M367 114H428M367 126H412" />
        <rect fill="url(#team-tick)" x="364" y="140" width="38" height="14" rx="7" />
      </g>

      {/* Plant */}
      <path className={styles.stem} d="M80 318C80 296 78 284 72 270M80 312C84 292 92 284 100 278M80 316C74 304 64 298 56 296" />
      <path className={styles.leaf} d="M72 272C56 262 54 240 66 226C80 238 84 258 72 272Z" />
      <path className={styles.leafDark} d="M99 280C100 262 112 250 128 248C128 266 116 280 99 280Z" />
      <path className={styles.leafDark} d="M57 298C42 300 30 292 26 278C42 274 54 282 57 298Z" />
      <path className={styles.pot} d="M60 314H100L95 352H65Z" />

      <g transform="translate(200 238) scale(1.1)">
        <Person look={people.maya} />
      </g>
      <g transform="translate(408 230) scale(1.12)">
        <Person look={people.sam} />
      </g>
      {/* Sam's arm: the elbow rests on the desk, the hand points at the screen */}
      <path className={styles.sleeve} d="M372 316C352 322 338 334 334 342L322 294" />
      <path className={styles.cuff} d="M315 290L328 286.500" />
      <path className={styles.finger} d="M315 268L308 248" />
      <path className={styles.hand} d="M311 270C311 262 322 260 326 266C329 271 330 278 328 284L316 287C312 282 310 276 311 270Z" />
      <path className={styles.knuckle} d="M318 270C321 269 324 270 326 272M317 276C320 275 324 276 327 278" />

      {/* Desk */}
      <path className={styles.leg} d="M92 366L82 428M508 366L518 428" />
      <rect className={styles.desk} x="34" y="352" width="532" height="15" rx="7.5" />
      <rect className={styles.laptop} x="140" y="288" width="120" height="66" rx="9" />
      <circle className={styles.logo} cx="200" cy="320" r="7" />
      <rect className={styles.laptopFoot} x="128" y="349" width="144" height="6" rx="3" />
      <path className={styles.handle} d="M492 327H498A8 8 0 0 1 498 343H492" />
      <path className={styles.mug} d="M464 320H493V344A8 8 0 0 1 485 352H472A8 8 0 0 1 464 344Z" />

      {tiles.map(({ icon: Icon, x, y, from, at }) => (
        <g key={y} transform={`translate(${x} ${y})`}>
          <g data-build="move" data-x={from} data-at={at} data-span="0.3">
            <g data-build="pop" data-at={at} data-span="0.2">
              <rect className={cx(styles.tile, Icon === Check && styles.tileTick)} x="-29" y="-29" width="58" height="58" rx="17" />
              <Icon className={Icon === Check ? styles.iconLight : styles.icon} x={-13} y={-13} size={26} strokeWidth={2} />
            </g>
          </g>
        </g>
      ))}
    </svg>
  )
}
