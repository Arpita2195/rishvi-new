import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import type { ScriptPageData } from '../../linnworks.types'
import { GlowList, glowStyles } from '@/shared/components/ui/GlowList'
import { RowsMotion } from './RowsMotion'
import styles from './ScriptReport.module.css'

/** What a script's report returns, what can be set, and what it is for. */
export function ScriptReport({ page }: { page: ScriptPageData }) {
  return (
    <>
      <RevealSection aria-labelledby="values-heading">
        <div className="wrap">
          <SectionIntro
            id="values-heading"
            heading="Reported Values"
            lead="The report returns the following values:"
            centered
          />
          <RowsMotion className={styles.panel}>
            <span className={styles.progress} data-motion="progress" aria-hidden="true" />
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Column Name</th>
                  <th scope="col">Description</th>
                </tr>
              </thead>
              <tbody>
                {page.values.map(({ column, description }, i) => (
                  <tr key={`${column}-${i}`}>
                    <th scope="row">{column}</th>
                    <td>{description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </RowsMotion>
        </div>
      </RevealSection>

      <RevealSection className={styles.tinted} aria-labelledby="summary-heading">
        <div className="wrap">
          <GlowList className={cx(styles.grid, page.parameters.length === 0 && styles.alone)}>
          {page.parameters.length > 0 && (
            <li className={styles.item} data-motion="reveal-left">
              <div className={cx(styles.card, glowStyles.card)} data-motion="card">
                <span className={glowStyles.glow} data-motion="glow" aria-hidden="true" />
                <h2 className={styles.title}>Parameters</h2>
                <ol className={styles.parameters}>
                  {page.parameters.map((text, i) => (
                    <li key={text} data-motion="reveal-left" data-delay={Math.min(0.4, i * 0.06)}>
                      {text}
                    </li>
                  ))}
                </ol>
              </div>
            </li>
          )}
            <li className={styles.item} data-motion="reveal-right" data-delay="0.1">
              <div className={cx(styles.card, glowStyles.card)} data-motion="card">
                <span className={glowStyles.glow} data-motion="glow" aria-hidden="true" />
                <h2 id="summary-heading" className={styles.title}>
                  Summary
                </h2>
                <p>{page.summary}</p>
              </div>
            </li>
          </GlowList>
        </div>
      </RevealSection>
    </>
  )
}
