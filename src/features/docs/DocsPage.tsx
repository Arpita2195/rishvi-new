import { ChevronRight } from 'lucide-react'
import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { BuildOnLoad } from '@/shared/components/ui/BuildOnScroll'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { getDocs } from '@/shared/lib/content'
import { keepWhole } from '@/shared/lib/keepWhole'
import { DocsScene } from './components/DocsScene'
import { categories, categoryId, kicker, lead, title } from './data/hub'
import styles from './DocsPage.module.css'

/** All documentation, one card for each category. */
export async function DocsPage() {
  const docs = await getDocs()
  const groups = categories.map(category => ({
    ...category,
    guides: docs.filter(doc => doc.category === category.name),
  }))

  return (
    <>
      <Banner
        title={title}
        label={kicker}
        drawing={
          <BuildOnLoad className={styles.scene}>
            <DocsScene />
          </BuildOnLoad>
        }
      >
        <p className={styles.lead}>{keepWhole(lead)}</p>
        <ul className={styles.topics}>
          {groups.map(({ name, Icon, guides }) => (
            <li key={name}>
              <a href={`#${categoryId(name)}`}>
                <Icon size={17} aria-hidden="true" />
                {keepWhole(name)}
                <span>{guides.length}</span>
              </a>
            </li>
          ))}
        </ul>
      </Banner>
      <RevealSection className={styles.section} aria-label={title}>
        <ul className={`wrap ${styles.grid}`}>
          {groups.map(({ name, Icon, guides }, i) => (
              <li key={name} id={categoryId(name)} className={styles.card} data-motion="reveal" data-delay={i * 0.08}>
                <div className={styles.head}>
                  <span className={styles.icon}>
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <h2>{keepWhole(name)}</h2>
                  <span className={styles.count}>
                    {guides.length}
                    <span className={styles.hidden}> {guides.length === 1 ? 'guide' : 'guides'}</span>
                  </span>
                </div>
                <ul className={styles.guides}>
                  {guides.map(guide => (
                    <li key={guide.href}>
                      <a href={guide.href}>
                        <span>{keepWhole(guide.title)}</span>
                        <ChevronRight size={17} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
          ))}
        </ul>
      </RevealSection>
      <Cta heading="Did You Not Find Your Answer?" />
    </>
  )
}
