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
  /** White, for a page where the section before it is already light. */
  plain?: boolean
}

/** Up to this many questions are too short a list to stand beside both the intro and the drawing. */
const SHORT_LIST = 8

/** The questions of an inner page, next to someone who asks them. */
export function Faq({ intro, items, who, plain }: FaqProps) {
  const short = items.length <= SHORT_LIST
  return (
    <RevealSection className={cx(!plain && styles.section)} aria-labelledby="faq-heading">
      <div className={cx('wrap', styles.grid, short && styles.short)}>
        <div className={styles.intro}>
          <SectionIntro id="faq-heading" {...intro} centered={short} />
        </div>
        <Questions items={items} who={who} />
      </div>
    </RevealSection>
  )
}
