import { Layers, Store } from 'lucide-react'
import { results } from '../../drawings/results'
import type { AppPageData } from '../../linnworks.types'
import styles from './ChannelSyncVisual.module.css'
import base from './HeroVisual.module.css'
import { HeroVisualMotion } from './HeroVisualMotion'
import { Connector } from './parts'

/** What is kept in step: the first features the page names, else what its opening words name. */
function highlights(page: AppPageData) {
  const cards = page.sections.find(section => section.kind === 'cards')
  return cards?.kind === 'cards' ? cards.items.slice(0, 3).map(item => item.title) : ['Orders', 'Stock', 'Prices']
}

/** The channel and Linnworks, with data going both ways. */
export function ChannelSyncVisual({ page }: { page: AppPageData }) {
  return (
    <HeroVisualMotion className={base.frame}>
      <div className={base.card}>
        <div className={base.node} data-motion="node">
          <span className={base.nodeIcon}>
            <Store size={18} strokeWidth={2} />
          </span>
          <span className={base.nodeBody}>
            <span className={base.nodeMeta}>Sales Channel</span>
            <span className={base.title}>{page.name.replace(/( Channel)? Integration$/, '')}</span>
          </span>
          <span className={base.statusDot} />
        </div>
        <Connector twoWay />
        <div className={base.dark} data-motion="node">
          <span className={base.darkIcon}>
            <Layers size={20} strokeWidth={2} />
          </span>
          <span className={base.nodeBody}>
            <span className={base.small}>Central Hub</span>
            <span className={base.title}>Linnworks</span>
          </span>
        </div>
        <Connector twoWay />
        {results[page.slug] && (
          <div className={base.result} data-motion="node">
            {results[page.slug]}
          </div>
        )}
        <ul className={styles.chips}>
          {highlights(page).map(name => (
            <li key={name} className={styles.chip} data-motion="mark">
              {name}
            </li>
          ))}
        </ul>
      </div>
    </HeroVisualMotion>
  )
}
