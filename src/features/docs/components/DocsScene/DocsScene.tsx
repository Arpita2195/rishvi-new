import { Boxes, Plug, Truck } from 'lucide-react'
import styles from './DocsScene.module.css'

/** The three categories, each linked to one open guide. */
const satellites = [
  { Icon: Truck, x: 56, y: 66, from: -40, link: 'M84 70 C112 74 118 100 146 108', tone: 'var(--blue)' },
  { Icon: Boxes, x: 408, y: 54, from: 40, link: 'M380 60 C350 66 344 88 314 92', tone: 'var(--violet)' },
  { Icon: Plug, x: 390, y: 204, from: 40, link: 'M364 196 C344 184 338 170 314 168', tone: 'var(--magenta)' },
]

export function DocsScene() {
  return (
    <svg className={styles.scene} viewBox="0 0 460 260">
      {satellites.map(({ link, tone }) => (
        <path key={link} className={styles.link} d={link} stroke={tone} />
      ))}
      <g data-build="move" data-x="44" data-at="0.15" data-span="0.4">
        <rect className={styles.sheet} x="112" y="40" width="150" height="190" rx="14" transform="rotate(-9 187 135)" />
      </g>
      <g data-build="move" data-x="-44" data-at="0.15" data-span="0.4">
        <rect className={styles.sheet} x="198" y="40" width="150" height="190" rx="14" transform="rotate(9 273 135)" />
      </g>
      <g data-build="pop" data-at="0" data-span="0.35">
        <rect className={styles.sheet} x="140" y="22" width="180" height="224" rx="16" />
        <rect x="160" y="42" width="140" height="34" rx="9" fill="var(--violet-soft)" />
        <rect x="174" y="53" width="86" height="12" rx="6" fill="var(--navy)" />
        <path d="M282 22h22v40l-11-9-11 9z" fill="var(--violet)" />
      </g>
      {[96, 130, 164, 198].map((y, i) => (
        <g key={y}>
          <circle data-build="pop" data-at={0.4 + i * 0.12} cx="172" cy={y + 8} r="11" fill={i % 2 ? 'var(--blue)' : 'var(--violet)'} />
          <path data-build="pop" data-at={0.46 + i * 0.12} className={styles.tick} d={`M167 ${y + 8}l3.5 3.5 6-7`} />
          <rect data-build="fill" data-at={0.46 + i * 0.12} x="192" y={y} width="104" height="7" rx="3.5" fill="var(--violet-tint)" />
          <rect data-build="fill" data-at={0.5 + i * 0.12} x="192" y={y + 13} width="72" height="7" rx="3.5" fill="var(--line)" />
        </g>
      ))}
      {satellites.map(({ Icon, x, y, from }, i) => (
        <g key={x} data-build="move" data-x={from} data-at={0.2 + i * 0.1} data-span="0.4">
          {/* Floats by CSS on its own element, so it never fights the entrance */}
          <g className={styles.float} style={{ animationDelay: `${i * -1.6}s` }}>
            <rect className={styles.sheet} x={x - 30} y={y - 30} width="60" height="60" rx="16" />
            <Icon x={x - 15} y={y - 15} width={30} height={30} color="var(--violet-dark)" />
          </g>
        </g>
      ))}
    </svg>
  )
}
