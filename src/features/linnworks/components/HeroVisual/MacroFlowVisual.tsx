import { Package, Workflow } from 'lucide-react'
import { results } from '../../drawings/results'
import type { MacroPageData } from '../../linnworks.types'
import base from './HeroVisual.module.css'
import { HeroVisualMotion } from './HeroVisualMotion'
import styles from './MacroFlowVisual.module.css'
import { CheckMark, Connector } from './parts'

/** An open order goes through the macro and comes out with its main jobs done. */
export function MacroFlowVisual({ page }: { page: MacroPageData }) {
  return (
    <HeroVisualMotion className={base.frame}>
      <div className={base.card}>
        <div className={base.node} data-motion="node">
          <span className={base.nodeIcon}>
            <Package size={18} strokeWidth={2} />
          </span>
          <span className={base.nodeBody}>
            <span className={base.nodeMeta}>Trigger</span>
            <span className={base.title}>Open Order</span>
          </span>
          <span className={base.statusDot} />
        </div>
        <Connector />
        <div className={base.dark} data-motion="node">
          <span className={base.darkIcon}>
            <Workflow size={20} strokeWidth={2} />
          </span>
          <span className={base.nodeBody}>
            <span className={base.small}>{page.layout === 'guide' && page.code ? `Macro (${page.code})` : 'Macro'}</span>
            <span className={base.title}>{page.name}</span>
          </span>
        </div>
        <Connector />
        {results[page.slug] && (
          <div className={base.result} data-motion="node">
            {results[page.slug]}
          </div>
        )}
        <ul className={`${base.pills} ${styles.outputs}`}>
          {page.features.slice(0, 3).map(({ title }) => (
            <li key={title} className={base.pill} data-motion="row">
              <CheckMark />
              <span className={base.pillText}>{title}</span>
            </li>
          ))}
        </ul>
      </div>
    </HeroVisualMotion>
  )
}
