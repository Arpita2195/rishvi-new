import { ArrowLeft, ArrowLeftRight, ArrowRight } from 'lucide-react'
import { BuildOnScroll } from '@/shared/components/ui/BuildOnScroll'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import { flows, sync, type Direction } from '../../data/journey'
import styles from './Sync.module.css'

const directions: Record<Direction, { label: string; Icon: typeof ArrowRight }> = {
  odoo: { label: 'to Odoo', Icon: ArrowRight },
  linnworks: { label: 'to Linnworks', Icon: ArrowLeft },
  both: { label: 'both ways', Icon: ArrowLeftRight },
}

/* The rows are 60 high with 12 between them, as in the CSS */
const WIDTH = 110
const HEIGHT = flows.length * 72 - 12
const rowMiddle = (i: number) => 30 + i * 72
const hubMiddle = (i: number) => HEIGHT / 2 + (i - (flows.length - 1) / 2) * 12

/** The lines between a system and the rows. Each one is drawn the way its data goes. */
function Lines({ side }: { side: 'left' | 'right' }) {
  const [hubX, rowX] = side === 'left' ? [0, WIDTH] : [WIDTH, 0]
  return (
    <BuildOnScroll className={styles.lines}>
      <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
        {flows.map(({ name, to }, i) => {
          const hub = `${hubX} ${hubMiddle(i)}`
          const row = `${rowX} ${rowMiddle(i)}`
          const bend = WIDTH / 2
          const outwards = (side === 'left') === (to !== 'linnworks')
          const [start, end] = outwards ? [hub, row] : [row, hub]
          const [a, b] = outwards ? [hubMiddle(i), rowMiddle(i)] : [rowMiddle(i), hubMiddle(i)]
          return (
            <path
              key={name}
              className={cx(styles.line, styles[to])}
              d={`M ${start} C ${bend} ${a} ${bend} ${b} ${end}`}
              pathLength={1}
              data-build="draw"
              data-at={i * 0.12 + (outwards ? 0 : 0.2)}
              data-span="0.25"
            />
          )
        })}
      </svg>
    </BuildOnScroll>
  )
}

export function Sync() {
  return (
    <RevealSection className={styles.section} aria-labelledby="sync-heading">
      <div className="wrap">
        <SectionIntro id="sync-heading" kicker={sync.kicker} heading={sync.heading} lead={sync.lead} centered />
        <div className={styles.board}>
          <div className={cx(styles.hub, styles.first)}>
            <span className={styles.logo}>
              <img src="/uploads/linnworks-certified-black.webp" alt="Linnworks Certified Partner" width="153" height="200" loading="lazy" decoding="async" />
            </span>
            <h3 className={styles.name}>{sync.linnworks.name}</h3>
            <p className={styles.text}>{sync.linnworks.text}</p>
          </div>
          <Lines side="left" />
          <ul className={styles.rows}>
            {flows.map(({ name, to }) => {
              const { label, Icon } = directions[to]
              return (
                <li key={name} className={cx(styles.row, styles[to])}>
                  <span className={styles.flow}>{name}</span>
                  <span className={styles.way}>
                    {label}
                    <Icon size={16} strokeWidth={2.2} aria-hidden="true" />
                  </span>
                </li>
              )
            })}
          </ul>
          <Lines side="right" />
          <div className={cx(styles.hub, styles.second)}>
            <span className={styles.logo}>
              <img src="/odoo-partner/odoo-name.webp" alt="" width="184" height="61" loading="lazy" decoding="async" />
            </span>
            <h3 className={styles.name}>{sync.odoo.name}</h3>
            <p className={styles.text}>{sync.odoo.text}</p>
          </div>
        </div>
      </div>
    </RevealSection>
  )
}
