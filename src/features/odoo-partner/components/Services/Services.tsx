import { ArrowRight } from 'lucide-react'
import { BuildOnScroll } from '@/shared/components/ui/BuildOnScroll'
import { odooScenes } from '@/shared/components/ui/OdooScenes'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { pageHref } from '@/shared/config/routes'
import { keepWhole } from '@/shared/lib/keepWhole'
import { serviceItems, services } from '../../data/content'
import styles from './Services.module.css'

/** In the order of the services. */
const scenes = [
  odooScenes.implementation,
  odooScenes.customization,
  odooScenes.integration,
  odooScenes.migration,
  odooScenes.training,
  odooScenes.consulting,
]

export function Services() {
  return (
    <RevealSection className={styles.section} aria-labelledby="services-heading">
      <div className="wrap">
        <SectionIntro
          id="services-heading"
          kicker={services.kicker}
          heading={services.heading}
          lead={services.lead}
          centered
        />
        <ul className={styles.grid}>
          {serviceItems.map(({ title, text, href }, i) => {
            const Scene = scenes[i]
            return (
              <li key={title} className={styles.card}>
                <BuildOnScroll className={styles.scene}>
                  <Scene />
                </BuildOnScroll>
                <div className={styles.body}>
                  <h3 className={styles.title}>{keepWhole(title)}</h3>
                  <p className={styles.text}>{keepWhole(text)}</p>
                  {/* The link covers the whole card */}
                  <a className={styles.link} href={pageHref(href)} aria-label={`${services.link}: ${title}`}>
                    {services.link}
                    <ArrowRight className={styles.arrow} size={17} strokeWidth={2.2} aria-hidden="true" />
                  </a>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </RevealSection>
  )
}
