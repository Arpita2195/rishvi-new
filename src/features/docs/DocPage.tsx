import { CalendarDays } from 'lucide-react'
import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { BuildOnLoad } from '@/shared/components/ui/BuildOnScroll'
import { Contents } from '@/shared/components/ui/Contents'
import { FoldBox } from '@/shared/components/ui/FoldBox'
import { MetaLine } from '@/shared/components/ui/MetaLine'
import { odooScenes } from '@/shared/components/ui/OdooScenes'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { pageHref, routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { getDocs, type Doc } from '@/shared/lib/content'
import { DocEnd } from './components/DocEnd'
import { DocNav } from './components/DocNav'
import { DocText, readDocText } from './components/DocText'
import { categoryPages, contentsFrom, contentsTitle, docsLabel, updatedLabel } from './data/content'
import styles from './DocPage.module.css'
import { structuredData } from './structuredData'

/** One documentation page, with the other pages of its category beside it. */
export async function DocPage({ doc }: { doc: Doc }) {
  const { title, category, updated, scene } = doc
  const pages = (await getDocs()).filter(other => other.category === category)
  const categoryPage = categoryPages[category]
  const Scene = scene && odooScenes[scene]
  const { intro, sections } = readDocText(doc)
  const headings = sections.map(({ id, text, level }) => ({ id, text, level }))
  const long = headings.length >= contentsFrom

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(doc) }} />
      <Banner
        title={title}
        trail={[{ label: docsLabel, href: pageHref(routes.docs) }, { label: category, href: categoryPage && pageHref(categoryPage) }]}
        drawing={
          Scene && (
            <BuildOnLoad className={styles.scene}>
              <Scene />
            </BuildOnLoad>
          )
        }
      >
        <MetaLine>
          <span>
            <CalendarDays size={16} aria-hidden="true" />
            <time dateTime={updated}>
              {updatedLabel} {doc.updatedLabel}
            </time>
          </span>
        </MetaLine>
      </Banner>
      <RevealSection className={styles.section} aria-label={title}>
        <div className={cx('wrap', styles.grid)}>
          <FoldBox className={styles.smallNav} title={category}>
            <DocNav pages={pages} current={doc.slug} />
          </FoldBox>
          {long && (
            <FoldBox className={styles.smallNav} title={contentsTitle}>
              <div className={styles.smallScroll} data-lenis-prevent>
                <Contents headings={headings} />
              </div>
            </FoldBox>
          )}
          <aside className={cx(styles.side, long && styles.long)}>
            <nav aria-labelledby="docs-nav-heading">
              <p id="docs-nav-heading" className={styles.sideTitle}>
                {category}
              </p>
              <DocNav pages={pages} current={doc.slug} />
            </nav>
            {long && (
              <nav className={styles.contents} aria-labelledby="contents-heading">
                <p id="contents-heading" className={styles.sideTitle}>
                  {contentsTitle}
                </p>
                <div className={styles.scroll} data-lenis-prevent>
                  <Contents headings={headings} foldSubs />
                </div>
              </nav>
            )}
          </aside>
          <div>
            <DocText intro={intro} sections={sections} />
            <DocEnd doc={doc} pages={pages} />
          </div>
        </div>
      </RevealSection>
      <Cta />
    </>
  )
}
