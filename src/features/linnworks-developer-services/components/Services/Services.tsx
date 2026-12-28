import { DatabaseBackup, LayoutDashboard, PackageCheck, Plug, Puzzle, Workflow } from 'lucide-react'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { keepWhole } from '@/shared/lib/keepWhole'
import { services } from '../../data/content'
import { PlatformScene } from './PlatformScene'
import styles from './Services.module.css'
import { ServicesMotion } from './ServicesMotion'

/** In the order of the services, on their icons and on their blocks. */
const icons = [Plug, Puzzle, Workflow, DatabaseBackup, LayoutDashboard, PackageCheck]

/** The six services around one platform that is made of six blocks. */
export function Services() {
  return (
    <RevealSection className={styles.section} aria-labelledby="services-heading">
      <div className="wrap">
        <SectionIntro id="services-heading" kicker={services.kicker} heading={services.heading} centered />
        <ServicesMotion className={styles.board}>
          <div className={styles.scene}>
            <PlatformScene icons={icons} />
          </div>
          <ul className={styles.list}>
            {services.items.map(({ title, text }, i) => {
              const Icon = icons[i]
              return (
                <li key={title} className={styles.item} data-motion="service" data-service={i}>
                  <span className={styles.icon} data-motion="icon" aria-hidden="true">
                    <Icon size={23} strokeWidth={1.8} />
                  </span>
                  <h3 className={styles.title}>{keepWhole(title)}</h3>
                  <p className={styles.text}>{keepWhole(text)}</p>
                </li>
              )
            })}
          </ul>
        </ServicesMotion>
      </div>
    </RevealSection>
  )
}
