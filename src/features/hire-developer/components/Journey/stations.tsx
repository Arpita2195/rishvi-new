import { cx } from '@/shared/lib/cx'
import { Portrait } from '@/shared/components/ui/People'
import styles from './stations.module.css'

/** All stations share this frame; they stand on its lower edge. data-build: see addParts. */
const frame = { className: styles.station, viewBox: '0 0 240 180', focusable: false } as const

/** The brief: its lines are written and ticked one by one. */
function Brief() {
  return (
    <svg {...frame}>
      <circle className={styles.disc} cx="120" cy="96" r="84" />
      <rect className={styles.card} x="66" y="20" width="108" height="152" rx="12" />
      <rect className={styles.clip} x="98" y="11" width="44" height="18" rx="7" />
      <rect className={styles.title} x="82" y="42" width="56" height="9" rx="4.500" data-build="fill" data-at="0" data-span="0.15" />
      {[60, 48, 64, 40].map((width, i) => (
        <g key={i} transform={`translate(0 ${70 + i * 26})`}>
          <circle className={styles.box} cx="89" cy="0" r="7.500" />
          <g data-build="pop" data-at={0.24 + i * 0.2} data-span="0.12">
            <circle className={styles.boxOn} cx="89" cy="0" r="7.500" />
            <path className={styles.tick} d="M85.600 0.300L88.200 2.900L92.600 -2.400" />
          </g>
          <rect className={styles.bar} x="104" y="-4" width={width - 8} height="8" rx="4" data-build="fill" data-at={0.12 + i * 0.2} data-span="0.16" />
        </g>
      ))}
    </svg>
  )
}

/** Three developers, and the one that fits best. */
function Match() {
  return (
    <svg {...frame}>
      <circle className={styles.disc} cx="120" cy="96" r="84" />
      <g data-build="pop" data-at="0" data-span="0.3">
        <circle className={styles.frame} cx="46" cy="112" r="35" />
        <Portrait id="match-maya" who="maya" x={46} y={112} r={31} />
      </g>
      <g data-build="pop" data-at="0.2" data-span="0.3">
        <circle className={styles.frame} cx="194" cy="112" r="35" />
        <Portrait id="match-noah" who="noah" x={194} y={112} r={31} />
      </g>
      <g data-build="pop" data-at="0.1" data-span="0.3">
        <circle className={styles.frame} cx="120" cy="86" r="51" />
        <Portrait id="match-lena" who="lena" x={120} y={86} r={45} />
      </g>
      <circle className={styles.ring} cx="120" cy="86" r="49" pathLength={1} transform="rotate(-90 120 86)" data-build="draw" data-at="0.45" data-span="0.35" />
      <g data-build="pop" data-at="0.75" data-span="0.2">
        <circle className={styles.badge} cx="156" cy="122" r="15" />
        <path className={styles.badgeTick} d="M149.500 122.500L154 127L162.500 117.500" />
      </g>
    </svg>
  )
}

/** The roadmap: the way through the project, up to the flag. */
function Roadmap() {
  return (
    <svg {...frame}>
      <circle className={styles.disc} cx="120" cy="96" r="84" />
      <path className={styles.card} d="M28 62L88 46L152 62L212 46V156L152 172L88 156L28 172Z" />
      <path className={styles.shadeFold} d="M88 46L152 62V172L88 156Z" />
      <path className={styles.fold} d="M88 46V156M152 62V172" />
      <path className={styles.wayBase} d="M50 146C70 122 82 140 104 126S112 92 138 100S170 118 184 86" />
      <path className={styles.way} d="M50 146C70 122 82 140 104 126S112 92 138 100S170 118 184 86" pathLength={1} data-build="draw" data-at="0" data-span="0.7" />
      {[
        { x: 50, y: 146, at: 0 },
        { x: 104, y: 126, at: 0.25 },
        { x: 138, y: 100, at: 0.45 },
      ].map(({ x, y, at }) => (
        <g key={x} data-build="pop" data-at={at} data-span="0.15">
          <circle className={styles.stop} cx={x} cy={y} r="6.500" />
        </g>
      ))}
      <g data-build="grow" data-at="0.65" data-span="0.3">
        <path className={styles.pole} d="M184 86V26" />
        <path className={styles.flag} d="M184 27C194 21 203 33 216 27V49C203 55 194 43 184 49Z" />
      </g>
    </svg>
  )
}

/** The dashboard fills up with results. */
function Dashboard() {
  return (
    <svg {...frame}>
      <circle className={styles.disc} cx="120" cy="96" r="84" />
      <rect className={styles.card} x="24" y="28" width="192" height="144" rx="13" />
      <path className={styles.head} d="M24 41A13 13 0 0 1 37 28H203A13 13 0 0 1 216 41V48H24Z" />
      {[37, 47, 57].map(x => (
        <circle key={x} className={styles.dot} cx={x} cy="38" r="2.800" />
      ))}
      <circle className={styles.donutBase} cx="68" cy="88" r="22" />
      <circle className={styles.donut} cx="68" cy="88" r="22" pathLength={1} transform="rotate(-90 68 88)" data-build="draw" data-at="0" data-span="0.6" />
      {[26, 40, 33, 52].map((height, i) => (
        <rect
          key={i}
          className={cx(styles.column, i % 2 === 1 && styles.columnStrong)}
          x={116 + i * 22}
          y={114 - height}
          width="13"
          height={height}
          rx="3.500"
          data-build="grow"
          data-at={0.1 + i * 0.12}
          data-span="0.25"
        />
      ))}
      <path className={styles.split} d="M40 126H200" />
      {[
        { y: 140, width: 128, at: 0.45 },
        { y: 156, width: 96, at: 0.6 },
      ].map(({ y, width, at }) => (
        <g key={y}>
          <rect className={styles.track} x="40" y={y - 3.5} width="160" height="7" rx="3.500" />
          <rect className={styles.progress} x="40" y={y - 3.5} width={width} height="7" rx="3.500" data-build="fill" data-at={at} data-span="0.35" />
        </g>
      ))}
    </svg>
  )
}

/** In the order of the steps. */
export const stations = [Brief, Match, Roadmap, Dashboard]
