import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import type { ChartBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import styles from './Chart.module.css'
import { ChartMotion } from './ChartMotion'
import { Section } from './Section'

export function Chart({ kicker, heading, lead, names, measures, max, ...place }: ChartBlock & Placement) {
  return (
    <Section {...place}>
      <SectionIntro id={place.id} kicker={kicker} heading={heading} lead={lead} centered />
      <ChartMotion className={styles.panel}>
        <table className={styles.chart}>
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
                  <td key={i} title={`${names[i]}, ${name}: ${value}`}>
                    <span className={styles.bar} style={{ width: `${(value / max) * 88}%` }} data-motion="bar" />
                    <span className={styles.value}>{value}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </ChartMotion>
    </Section>
  )
}
