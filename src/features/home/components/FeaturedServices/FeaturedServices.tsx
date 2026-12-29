import {
  ArrowRight,
  Boxes,
  CodeXml,
  Globe,
  Lightbulb,
  Megaphone,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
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

        <div className={styles.stage} data-motion="stage">
          <svg className={styles.arc} viewBox="0 0 1000 240" preserveAspectRatio="none" aria-hidden="true">
            <path
              className={styles.arcLine}
              data-motion="arcLine"
              pathLength="1"
              d="M0 12 Q500 250 1000 12"
            />
          </svg>
          {/* The same line on phones, from card to card */}
          <svg className={styles.arcDown} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path className={styles.arcLine} data-motion="arcDown" pathLength="1" d="M50 4 C20 20 80 34 50 50 S20 80 50 96" />
          </svg>

          <ul className={styles.cards}>
            {services.map(({ title, description, linkLabel, href, icon }) => {
              const Icon = ICONS[icon]
              return (
                <li key={title} className={styles.card} data-motion="card">
                  <div className={styles.cardIn} data-motion="cardInner">
                    <span className={styles.icon} aria-hidden="true">
                      <Icon size={30} strokeWidth={1.5} />
                    </span>
                    <h3 className={styles.name}>{title}</h3>
                    <p className={styles.desc}>{keepWhole(description)}</p>
                    <a className={styles.cta} href={pageHref(href)} aria-label={linkLabel}>
                      <span>Explore</span>
                      <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                    </a>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </FeaturedServicesMotion>
  )
}
