import { Banner } from '@/shared/components/sections/Banner'
import { Contents } from '@/shared/components/ui/Contents'
import { FoldBox } from '@/shared/components/ui/FoldBox'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { cx } from '@/shared/lib/cx'
import { LegalText, readLegalText } from './components/LegalText'
import { contentsTitle, legalPages, type LegalSlug } from './data/pages'
import styles from './LegalPage.module.css'

/** One legal page: its title area and the text, with a list of its sections beside it. */
export function LegalPage({ page }: { page: LegalSlug }) {
  const { title, Content, ...rest } = legalPages[page]
  const heading = 'heading' in rest ? rest.heading : undefined
  const { intro, sections } = readLegalText(Content)
  const headings = sections.map(({ id, text, level }) => ({ id, text, level }))

  return (
    <>
      <Banner title={title} heading={heading} />
      <RevealSection className={styles.section} aria-label={title}>
        <div className={cx('wrap', styles.grid)}>
          <FoldBox className={styles.smallContents} title={contentsTitle}>
            <Contents headings={headings} />
          </FoldBox>
          <aside className={styles.side}>
            <nav aria-labelledby="contents-heading">
              <p id="contents-heading" className={styles.sideTitle}>
                {contentsTitle}
              </p>
              <div className={styles.scroll} data-lenis-prevent>
                <Contents headings={headings} />
              </div>
            </nav>
          </aside>
          <LegalText intro={intro} sections={sections} />
        </div>
      </RevealSection>
    </>
  )
}
