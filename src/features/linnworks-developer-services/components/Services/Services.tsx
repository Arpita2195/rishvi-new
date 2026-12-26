import { DatabaseBackup, LayoutDashboard, PackageCheck, Plug, Puzzle, Workflow } from 'lucide-react'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { services } from '../../data/content'
import styles from './Services.module.css'

/** In the order of the services. */
const icons = [Plug, Puzzle, Workflow, DatabaseBackup, LayoutDashboard, PackageCheck]

export function Services() {
  return (
    <RevealSection className={styles.section} aria-labelledby="services-heading">
      <div className="wrap">
        <SectionIntro id="services-heading" kicker={services.kicker} heading={services.heading} centered />
        <ul className={styles.list}>
          {services.items.map(({ title, text }, i) => {
            const Icon = icons[i]
            return (
              <li key={title} className={styles.item}>
                <div className={styles.row} data-motion="reveal" data-delay={(i % 2) * 0.1}>
                  <span className={styles.tile} aria-hidden="true">
                    <Icon size={26} strokeWidth={1.7} />
                  </span>
                  <div>
                    <h3 className={styles.title}>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </RevealSection>
  )
}
