import { Calculator, Check, Layers, Sheet } from 'lucide-react'
import type { ReactNode } from 'react'
import { BuildOnScroll } from '@/shared/components/ui/BuildOnScroll'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { move } from '../../data/journey'
import styles from './Move.module.css'

const logo = (file: string, width: number, height: number) => (
  <img src={`/software-logos/${file}.webp`} alt="" width={width} height={height} loading="lazy" decoding="async" />
)

const sources: readonly { name: string; sign: ReactNode }[] = [
  { name: 'Xero', sign: logo('xero', 66, 66) },
  { name: 'Sage', sign: logo('sage', 117, 63) },
  { name: 'QuickBooks', sign: logo('quickbooks', 69, 69) },
  { name: 'SAP', sign: <Layers size={22} strokeWidth={1.9} /> },
  { name: 'Tally', sign: <Calculator size={22} strokeWidth={1.9} /> },
  { name: 'Spreadsheets', sign: <Sheet size={22} strokeWidth={1.9} /> },
]

export function Move() {
  return (
    <RevealSection className={styles.section} aria-labelledby="move-heading">
      <div className="wrap">
        <div className={styles.band}>
          <div className={styles.copy}>
            <SectionIntro id="move-heading" kicker={move.kicker} heading={move.heading} lead={move.lead} />
          </div>
          <div className={styles.route}>
            <div>
              <h3 className={styles.from}>{move.from}</h3>
              <ul className={styles.sources}>
                {sources.map(({ name, sign }) => (
                  <li key={name} className={styles.source}>
                    <span className={styles.sign} aria-hidden="true">
                      {sign}
                    </span>
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </div>
            <BuildOnScroll className={styles.arrow}>
              <svg viewBox="0 0 84 40" width="84" height="40">
                <path d="M4 20H76" pathLength={1} data-build="draw" data-span="0.7" />
                <path d="M62 6 78 20 62 34" pathLength={1} data-build="draw" data-at="0.7" data-span="0.3" />
              </svg>
            </BuildOnScroll>
            <div className={styles.goal}>
              <img src="/odoo-partner/odoo-name.webp" alt="Odoo" width="184" height="61" loading="lazy" decoding="async" />
              <span className={styles.done} aria-hidden="true">
                <Check size={18} strokeWidth={3} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  )
}
