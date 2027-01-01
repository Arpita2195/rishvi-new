import { ArrowRight } from 'lucide-react'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { pageTexts, relatedPages, type LinkedPage } from '@/shared/config/relatedPages'
import { pageHref, type RoutePath } from '@/shared/config/routes'
import { keepWhole } from '@/shared/lib/keepWhole'
import styles from './RelatedPages.module.css'

interface Props {
  /** The page that shows the links. Without an entry in relatedPages it shows nothing. */
  of?: string
  /** The pages to link to, in place of those of `of`. */
  pages?: readonly LinkedPage[]
  heading?: string
  tinted?: boolean
}

/** Short links to pages about a neighbouring subject, each with a line on when it is the right one. */
export function RelatedPages({ of, pages = relatedPages[of as RoutePath], heading = 'Looking for Something Slightly Different?', tinted }: Props) {
  if (!pages?.length) return null

  return (
    <RevealSection style={tinted ? { background: 'var(--light)' } : undefined} className={styles.section} aria-labelledby="related-heading">
      <div className="wrap">
        <h2 id="related-heading" className={styles.heading} data-motion="reveal">
          {keepWhole(heading)}
        </h2>
        <ul className={styles.list}>
          {pages.map(path => (
            <li key={path} data-motion="reveal">
              <a href={pageHref(path)}>
                <span className={styles.title}>
                  {pageTexts[path].title}
                  <ArrowRight size={18} aria-hidden="true" />
                </span>
                <span>{keepWhole(pageTexts[path].text)}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </RevealSection>
  )
}
