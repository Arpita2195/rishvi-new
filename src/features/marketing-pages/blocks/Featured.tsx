import { ArrowRight } from 'lucide-react'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { keepWhole } from '@/shared/lib/keepWhole'
import type { ButtonLink, FeaturedBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import { Drawing } from './Drawing'
import styles from './Featured.module.css'
import { Section } from './Section'
import { Ticks } from './Ticks'

/** The link covers the whole card. */
const CardLink = ({ label, href }: ButtonLink) => (
  <a className={styles.link} href={href}>
    {label}
    <ArrowRight className={styles.arrow} size={17} strokeWidth={2.2} aria-hidden="true" />
  </a>
)

export function Featured({ kicker, heading, lead, drawing, main, items, ...place }: FeaturedBlock & Placement) {
  return (
    <Section {...place}>
      <div className={styles.top}>
        <SectionIntro id={place.id} kicker={kicker} heading={heading} lead={lead} />
        <Drawing name={drawing} className={styles.drawing} atOnce={place.first} />
      </div>
      <div className={styles.grid}>
        <div className={styles.main} data-motion="reveal">
          <Drawing name={main.drawing} className={styles.mainScene} />
          <h3 className={styles.title}>{keepWhole(main.title)}</h3>
          <p>{keepWhole(main.text)}</p>
          <p>{keepWhole(main.more)}</p>
          <h4 className={styles.listTitle}>{main.listTitle}</h4>
          <Ticks items={main.points} className={styles.points} />
          <CardLink {...main.link} />
        </div>
        <ul className={styles.items}>
          {items.map(({ title, text, drawing: scene, link }) => (
            <li key={title} className={styles.tile} data-motion="reveal">
              <Drawing name={scene} className={styles.scene} />
              <div className={styles.copy}>
                <h3 className={styles.title}>{keepWhole(title)}</h3>
                <p>{keepWhole(text)}</p>
                <CardLink {...link} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
