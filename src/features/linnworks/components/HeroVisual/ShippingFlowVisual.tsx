import { Package } from 'lucide-react'
import { results } from '../../drawings/results'
import type { AppPageData } from '../../linnworks.types'
import base from './HeroVisual.module.css'
import { HeroVisualMotion } from './HeroVisualMotion'
import { CheckMark, Connector } from './parts'
import styles from './ShippingFlowVisual.module.css'

/** Widths of the bars of a made-up barcode. */
const barcode = [3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 3, 1, 4, 2, 1, 1, 3, 2, 1, 4, 1, 2, 3, 1]

/** Up to three things the integration does, in the page's own words. */
function statuses(page: AppPageData) {
  if (page.list) return page.list.slice(0, 3).map(item => (typeof item === 'string' ? item : item.text))
  for (const section of page.sections) {
    if (section.kind === 'cards') return section.items.slice(0, 3).map(item => item.title)
  }
  // A long guide: the chapters about the work itself, not its introduction or help
  for (const section of page.sections) {
    if (section.kind === 'topics') {
      const titles = section.topics.map(topic => topic.title)
      return titles.filter(title => /label|order|tracking/i.test(title)).slice(0, 3)
    }
  }
  return []
}

/** A Linnworks order becomes a courier's label, then the work that follows is done. */
export function ShippingFlowVisual({ page }: { page: AppPageData }) {
  const carrier = page.name.replace(/ (Shipping.*|Integration)$/, '')
  const logo = page.images?.[0]

  return (
    <HeroVisualMotion className={base.frame}>
      <div className={base.card}>
        <div className={base.node} data-motion="node">
          <span className={base.nodeIcon}>
            <Package size={18} strokeWidth={2} />
          </span>
          <span className={base.nodeBody}>
            <span className={base.nodeMeta}>Order</span>
            <span className={base.title}>Linnworks Order</span>
          </span>
          <span className={base.statusDot} />
        </div>
        <Connector />
        <div className={styles.label} data-motion="node">
          <div className={styles.carrier}>
            {logo && <img src={logo.src} alt="" width={logo.width} height={logo.height} className={styles.logo} />}
            <span className={base.title}>{carrier}</span>
          </div>
          <div className={styles.barcode}>
            {barcode.map((width, i) => (
              <span key={i} style={{ flexGrow: width }} />
            ))}
          </div>
        </div>
        <Connector />
        {results[page.slug] && (
          <div className={base.result} data-motion="node">
            {results[page.slug]}
          </div>
        )}
        <ul className={base.pills}>
          {statuses(page).map(status => (
            <li key={status} className={base.pill} data-motion="row">
              <CheckMark />
              <span className={base.pillText}>{status}</span>
            </li>
          ))}
        </ul>
      </div>
    </HeroVisualMotion>
  )
}
