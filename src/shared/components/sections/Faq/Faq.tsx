import type { AccordionItem } from '@/shared/components/ui/Accordion'
import type { people } from '@/shared/components/ui/People'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { cx } from '@/shared/lib/cx'
import styles from './Faq.module.css'
import { Questions } from './Questions'

interface FaqProps {
  intro: { kicker?: string; heading: string; lead?: string }
  items: readonly AccordionItem[]
  /** The person who asks. */
  who: keyof typeof people
}

/** The questions of an inner page, next to someone who asks them. */
export function Faq({ intro, items, who }: FaqProps) {
  return (
    <RevealSection className={styles.section} aria-labelledby="faq-heading">
      <div className={cx('wrap', styles.grid)}>
        <div className={styles.intro}>
          <SectionIntro id="faq-heading" {...intro} />
        </div>
        <Questions items={items} who={who} />
      </div>
    </RevealSection>
  )
}
