import Image from 'next/image'
import type { CSSProperties } from 'react'
import styles from './GlobeScene.module.css'

/** Bright points of the picture, in its own 1080 by 1080. */
const points = [
  [533, 440],
  [361, 394],
  [334, 708],
  [829, 478],
  [692, 617],
  [798, 257],
  [433, 326],
  [573, 654],
] as const

/** Light travels along these, from the brightest point outwards. */
const arcs = ['M533 440Q420 330 361 394', 'M533 440Q330 480 334 708', 'M533 440Q700 340 829 478', 'M533 440Q680 180 798 257', 'M829 478Q830 600 692 617', 'M334 708Q440 560 573 654']

const tail = [0.06, 0.12, 0.18, 0.24, 0.3, 0.36]

/** The globe of the live UK page in our colours, with light moving over it. */
export function GlobeScene() {
  return (
    <div className={styles.globe}>
      <Image src="/uk-e-invoicing/globe-violet.webp" alt="" width={1080} height={1080} sizes="(max-width: 960px) 460px, 560px" />
      <svg viewBox="0 0 1080 1080" focusable="false">
        {arcs.map((d, i) => (
          <g key={d}>
            <path className={styles.arc} d={d} />
            {/* Longer and longer lights with one common front: a tail that fades */}
            {tail.map(length => (
              <path key={length} className={styles.light} d={d} pathLength={1} style={{ '--length': length, animationDelay: `${i * -1.1}s` } as CSSProperties} />
            ))}
          </g>
        ))}
        {points.map(([x, y], i) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <circle className={styles.pulse} r="26" style={{ animationDelay: `${i * -0.5}s` }} />
            <circle className={styles.point} r="8" />
          </g>
        ))}
      </svg>
    </div>
  )
}
