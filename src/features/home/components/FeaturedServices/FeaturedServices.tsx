import { ArrowRight, Boxes, CodeXml, Globe, Lightbulb, Megaphone, Workflow, Zap, type LucideIcon } from 'lucide-react'
import { Button } from '@/shared/components/ui/Button'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { pageHref, routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { keepWhole } from '@/shared/lib/keepWhole'
import { services } from '../../data/services'
import type { ServiceIcon } from '../../home.types'
import styles from './FeaturedServices.module.css'
import { FeaturedServicesMotion } from './FeaturedServicesMotion'

const ICONS: Record<ServiceIcon, LucideIcon> = {
  workflow: Workflow,
  macro: Zap,
  boxes: Boxes,
  megaphone: Megaphone,
  code: CodeXml,
  lightbulb: Lightbulb,
  globe: Globe,
}

export function FeaturedServices() {
  return (
    <FeaturedServicesMotion className={styles.section} aria-labelledby="featured-services-heading">
      <div className={styles.panel}>
        <span className={cx(styles.glow, styles.glowA)} data-motion="glow" aria-hidden="true" />
        <span className={cx(styles.glow, styles.glowB)} data-motion="glow" aria-hidden="true" />

        <div className={styles.head}>
          <SectionIntro
            id="featured-services-heading"
            kicker="Featured Services"
            heading="Build Audience and Grow Your Business"
            lead="Offering tailored solutions to meet your unique needs with our featured services."
            centered
          />
          <Button data-motion="button" href={pageHref(routes.services)}>
            View All Services
          </Button>
        </div>

        <ul className={styles.cards}>
          {services.map(({ title, description, linkLabel, href, icon, photo }) => {
            const Icon = ICONS[icon]
            return (
              <li key={title} className={styles.slot} data-motion="card">
                <article className={styles.card}>
                  <div className={styles.photo}>
                    <img {...photo} width={800} height={520} loading="lazy" />
                  </div>
                  <span className={styles.icon} aria-hidden="true">
                    <Icon size={26} strokeWidth={1.8} />
                  </span>
                  <h3 className={styles.name}>{title}</h3>
                  <p className={styles.desc}>{keepWhole(description)}</p>
                  <a className={styles.cta} href={pageHref(href)} aria-label={linkLabel}>
                    <span>Explore</span>
                    <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                  </a>
                </article>
              </li>
            )
          })}
        </ul>
      </div>
    </FeaturedServicesMotion>
  )
}
