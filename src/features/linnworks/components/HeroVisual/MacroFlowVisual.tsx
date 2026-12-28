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
        <div className={`${base.node} ${base.title}`} data-motion="node">
          Open Order
        </div>
        <Connector />
        <div className={base.dark} data-motion="node">
          <span className={base.small}>{page.layout === 'guide' && page.code ? `Macro (${page.code})` : 'Macro'}</span>
          <span className={base.title}>{page.name}</span>
        </div>
        <Connector />
        <ul className={`${base.pills} ${styles.outputs}`}>
          {page.features.slice(0, 3).map(({ title }) => (
            <li key={title} className={base.pill} data-motion="row">
              <CheckMark />
              {title}
            </li>
          ))}
        </ul>
      </div>
    </HeroVisualMotion>
  )
}
