import { cx } from '@/shared/lib/cx'
import type { Office } from '../../data/content'
import styles from './MapDrawing.module.css'

interface Town {
  water: string
  parks: string[]
  /** Wide roads, then streets. */
  roads: string[]
  streets: string[]
  /** x, y, width, height */
  houses: [number, number, number, number][]
}

/** Made up: these are not the real streets. */
const towns: Record<Office['drawing'], Town> = {
  london: {
    water: 'M-20 214C70 176 110 238 196 226C286 212 300 262 396 246C470 234 520 200 620 222V290H-20Z',
    parks: ['M34 24H128Q140 24 138 36L128 84Q126 94 116 92L40 78Q30 76 30 66V30Q30 24 34 24Z', 'M452 118C478 100 530 104 546 124C558 146 530 168 496 164C462 164 434 138 452 118Z'],
    roads: ['M-20 128C90 106 180 150 300 132C410 116 480 70 620 62', 'M214 -20C226 60 262 96 300 132C334 164 352 200 350 280'],
    streets: ['M-20 60L620 8', 'M-20 178C90 150 180 192 330 176C450 166 540 190 620 176', 'M96 -20L160 200', 'M400 -20C396 40 410 90 430 180', 'M520 -20L560 190', 'M300 132L330 -20'],
    houses: [[176, 34, 34, 22], [170, 74, 44, 26], [246, 30, 42, 24], [262, 66, 30, 22], [352, 30, 30, 34], [350, 80, 40, 20], [430, 34, 62, 22], [444, 74, 50, 18], [30, 138, 46, 22], [104, 146, 32, 20], [186, 154, 60, 18], [366, 142, 44, 18], [548, 36, 40, 14], [562, 90, 36, 50]],
  },
  ahmedabad: {
    water: 'M470 -20C500 40 452 92 476 150C496 200 470 240 492 290H566C546 240 566 196 546 148C526 96 570 44 546 -20Z',
    parks: ['M44 158H122Q132 158 132 168V214Q132 224 122 224H44Q34 224 34 214V168Q34 158 44 158Z', 'M344 34H408Q418 34 418 44V74Q418 84 408 84H344Q334 84 334 74V44Q334 34 344 34Z'],
    roads: ['M-20 132H300C390 132 430 118 620 118', 'M300 -20V280'],
    streets: ['M-20 58H470', 'M-20 236C120 236 220 212 470 212', 'M84 -20V132', 'M190 -20V280', 'M400 118V280', 'M150 132V280', 'M586 -20V280', 'M546 60H620', 'M556 190H620'],
    houses: [[20, 16, 46, 26], [102, 14, 70, 28], [208, 14, 74, 28], [16, 76, 50, 38], [102, 76, 34, 38], [146, 76, 28, 38], [208, 76, 40, 38], [256, 76, 28, 38], [208, 150, 74, 22], [208, 180, 40, 22], [318, 152, 66, 18], [318, 180, 30, 18], [356, 180, 28, 18], [416, 146, 36, 50], [318, 230, 66, 26], [208, 238, 74, 22]],
  },
}

/** A map in the site's colours with a pin that drops in. Only decoration. */
export function MapDrawing({ town }: { town: Office['drawing'] }) {
  const { water, parks, roads, streets, houses } = towns[town]
  const grad = `pin-${town}`
  return (
    <svg className={styles.map} viewBox="0 0 600 260" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1">
          <stop className={styles.from} />
          <stop className={styles.to} offset="1" />
        </linearGradient>
      </defs>
      {parks.map(d => (
        <path key={d} className={styles.park} d={d} />
      ))}
      <path className={styles.water} d={water} />
      {houses.map(([x, y, width, height], i) => (
        <rect key={`${x}-${y}`} className={styles.house} x={x} y={y} width={width} height={height} rx="5" data-build="pop" data-at={(0.05 + (i % 6) * 0.06).toFixed(2)} data-span="0.2" />
      ))}
      {streets.map((d, i) => (
        <path key={d} className={styles.street} d={d} pathLength={1} data-build="draw" data-at={(i * 0.04).toFixed(2)} data-span="0.4" />
      ))}
      {roads.map(d => (
        <path key={d} className={cx(styles.street, styles.road)} d={d} pathLength={1} data-build="draw" data-at="0" data-span="0.45" />
      ))}
      <g transform="translate(300 132)">
        <ellipse className={styles.ring} rx="34" ry="13" data-build="pop" data-at="0.8" data-span="0.2" />
        <ellipse className={styles.shadow} rx="12" ry="4.5" data-build="pop" data-at="0.65" data-span="0.2" />
        <g data-build="move" data-y="-200" data-at="0.45" data-span="0.4">
          <path className={styles.pin} fill={`url(#${grad})`} d="M0 0C-9 -14 -27 -28 -27 -48A27 27 0 0 1 27 -48C27 -28 9 -14 0 0Z" />
          <circle className={styles.hole} cy="-48" r="10.500" />
        </g>
      </g>
    </svg>
  )
}
