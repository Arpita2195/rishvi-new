import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import type { StageBlock } from '../marketing-pages.types'
import type { Placement } from '../PageRenderer'
import { Drawing } from './Drawing'
import { Paragraphs } from './Paragraphs'
import { Section } from './Section'
import styles from './Stage.module.css'

export function Stage({ kicker, heading, drawing, texts, ...place }: StageBlock & Placement) {
  return (
    <Section {...place}>
      <SectionIntro id={place.id} kicker={kicker} heading={heading} centered />
      <Drawing name={drawing} className={styles.stage} atOnce={place.first} />
      <div className={styles.texts}>
        {texts.map(text => (
          <Paragraphs key={text} texts={[text]} />
        ))}
      </div>
    </Section>
  )
}
