import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import type { ChartBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import styles from './Chart.module.css'
import { ChartMotion } from './ChartMotion'
import { Section } from './Section'

/** Our own colours, in an order in which neighbours differ in lightness too. */
const colours = ['var(--blue)', 'var(--violet)', 'var(--violet-mid)', 'var(--navy)', 'var(--magenta)']

export function Chart({ kicker, heading, lead, names, measures, max, ...place }: ChartBlock & Placement) {
  return (
    <Section {...place}>
      <SectionIntro id={place.id} kicker={kicker} heading={heading} lead={lead} centered />
      <ChartMotion className={styles.panel}>
        <div className={styles.frame} aria-hidden="true">
          <ul className={styles.legend}>
            {measures.map(({ name }, i) => (
              <li key={name}>
                <span style={{ background: colours[i] }} />
                {name}
              </li>
            ))}
          </ul>
          <div className={styles.plot}>
            <div className={styles.scale}>
              {Array.from({ length: max + 1 }, (_, i) => (
                <span key={i}>{max - i}</span>
              ))}
            </div>
            {names.map((group, side) => (
              <div key={group} className={styles.group}>
                <div className={styles.bars}>
                  {measures.map(({ name, values }, i) => {
                    const value = values[side] ?? 0
                    return (
                      <div key={name} className={styles.bar} style={{ height: `${(value / max) * 100}%` }} title={`${group}, ${name}: ${value}`}>
                        <span className={styles.value}>{value}</span>
                        <span className={styles.fill} style={{ background: colours[i] }} data-motion="bar" />
                      </div>
                    )
                  })}
                </div>
                <div className={styles.measures}>
                  {measures.map(({ name }) => (
                    <span key={name}>{name}</span>
                  ))}
                </div>
                <p className={styles.name}>{group}</p>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.table}>
          <table>
            <caption>{heading}</caption>
            <thead>
              <tr>
                <td />
                {names.map(name => (
                  <th key={name} scope="col">
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {measures.map(({ name, values }) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  {values.map((value, i) => (
                    <td key={i}>{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartMotion>
    </Section>
  )
}
