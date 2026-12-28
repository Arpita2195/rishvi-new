import { ArrowLeft, ArrowRight } from 'lucide-react'
import { pageHref, routes } from '@/shared/config/routes'
import { site } from '@/shared/config/site'
import { externalLinkProps } from '@/shared/lib/externalLink'
import type { Doc } from '@/shared/lib/content'
import { help, shareLabel, shareTargets } from '../../data/content'
import styles from './DocEnd.module.css'

/** Under the text: share it, ask for help, and go to the page before or after this one. */
export function DocEnd({ doc, pages }: { doc: Doc; pages: readonly Doc[] }) {
  const place = pages.findIndex(({ slug }) => slug === doc.slug)
  const previous = pages[place - 1]
  const next = pages[place + 1]

  return (
    <div className={styles.end}>
      <div className={styles.row}>
        <div className={styles.share}>
          <p>{shareLabel}</p>
          <ul>
            {shareTargets.map(({ label, address }) => {
              const href = address + encodeURIComponent(site.url + doc.href)
              return (
                <li key={label}>
                  <a href={href} {...externalLinkProps(href)}>
                    {label}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
        <p>
          {help.question} <a href={pageHref(routes.contactUs)}>{help.link}</a>
        </p>
      </div>
      {(previous || next) && (
        <nav className={styles.pages} aria-label="Previous and next page">
          {previous && (
            <a className={styles.previous} href={previous.href} rel="prev">
              <ArrowLeft size={18} strokeWidth={2.2} aria-hidden="true" />
              {previous.title}
            </a>
          )}
          {next && (
            <a className={styles.next} href={next.href} rel="next">
              {next.title}
              <ArrowRight size={18} strokeWidth={2.2} aria-hidden="true" />
            </a>
          )}
        </nav>
      )}
    </div>
  )
}
