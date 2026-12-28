'use client'

import { Check, ChevronDown } from 'lucide-react'
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent } from 'react'
import { ScrollTrigger } from '@/shared/animation/gsap'
import { cx } from '@/shared/lib/cx'
import { keepWhole } from '@/shared/lib/keepWhole'
import type { Job } from '../../career.types'
import styles from './JobOpenings.module.css'

/** The same width as in the CSS: tabs beside one panel above it, an accordion below it. */
const TABS = '(min-width: 961px)'

function subscribe(onChange: () => void) {
  const query = window.matchMedia(TABS)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

/** True for tabs, false for the accordion, null in the server's HTML. */
function useTabs(): boolean | null {
  return useSyncExternalStore<boolean | null>(
    subscribe,
    () => window.matchMedia(TABS).matches,
    () => null,
  )
}

interface JobTabsProps {
  jobs: Job[]
  listTitle: string
}

/**
 * All jobs are always in the page. The CSS decides what shows: on a desktop the chosen job
 * next to the list, on smaller screens every title with its text folded away.
 * Without JavaScript every job stays open.
 */
export function JobTabs({ jobs, listTitle }: JobTabsProps) {
  const isTabs = useTabs()
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState<readonly number[]>([0])
  // Nothing fades in until the visitor has chosen a job
  const [touched, setTouched] = useState(false)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  // A link such as /career/#business-analyst opens that job
  useEffect(() => {
    const openFromHash = () => {
      const i = jobs.findIndex(({ id }) => `#${id}` === window.location.hash)
      if (i < 0) return
      setActive(i)
      setOpen([i])
      // After the other jobs have folded
      window.setTimeout(() => document.getElementById(jobs[i].id)?.scrollIntoView({ block: 'start' }), 350)
    }
    openFromHash()
    window.addEventListener('hashchange', openFromHash)
    return () => window.removeEventListener('hashchange', openFromHash)
  }, [jobs])

  const choose = (i: number) => {
    setTouched(true)
    setActive(i)
  }

  const toggle = (i: number) => {
    setTouched(true)
    setOpen(open.includes(i) ? open.filter(other => other !== i) : [...open, i])
  }

  const onKeyDown = (event: KeyboardEvent) => {
    const last = jobs.length - 1
    const next = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    choose(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <div className={cx(styles.jobs, touched && styles.touched)}>
      <div
        className={styles.list}
        role="tablist"
        aria-labelledby="jobs-heading"
        aria-orientation="vertical"
        style={{ '--active': active, '--count': jobs.length } as CSSProperties}
        onKeyDown={onKeyDown}
      >
        {jobs.map(({ id, title }, i) => (
          <button
            key={id}
            ref={el => {
              tabRefs.current[i] = el
            }}
            id={`tab-${id}`}
            type="button"
            role="tab"
            className={styles.tab}
            aria-selected={i === active}
            aria-controls={id}
            tabIndex={i === active ? 0 : -1}
            onClick={() => choose(i)}
          >
            {title}
          </button>
        ))}
        <span className={styles.bar} aria-hidden="true" />
      </div>

      <div className={styles.panels}>
        {jobs.map(({ id, title, responsibilities }, i) => {
          const isOpen = open.includes(i)
          return (
            <article
              key={id}
              id={id}
              className={cx(styles.job, i === active && styles.isActive, isOpen && styles.isOpen)}
              {...(isTabs && { role: 'tabpanel', 'aria-labelledby': `tab-${id}`, tabIndex: 0 })}
            >
              <h3 className={styles.title}>
                {isTabs ? (
                  title
                ) : (
                  <button
                    type="button"
                    className={styles.toggle}
                    aria-expanded={isTabs === null ? undefined : isOpen}
                    aria-controls={`text-${id}`}
                    onClick={() => toggle(i)}
                  >
                    {title}
                    <ChevronDown className={styles.chevron} size={20} strokeWidth={2} aria-hidden="true" />
                  </button>
                )}
              </h3>
              <div
                id={`text-${id}`}
                className={styles.fold}
                // The page gets longer or shorter, so the scroll animations below it have to measure again
                onTransitionEnd={event => {
                  if (event.target === event.currentTarget) ScrollTrigger.refresh()
                }}
              >
                <div className={styles.text}>
                  <h4 className={styles.listTitle}>{listTitle}</h4>
                  <ul className={styles.items}>
                    {responsibilities.map((item, n) => (
                      <li key={item} style={{ '--n': n } as CSSProperties}>
                        <Check className={styles.tick} size={17} strokeWidth={2.4} aria-hidden="true" />
                        <span>{keepWhole(item)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
