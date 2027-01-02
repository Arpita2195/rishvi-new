'use client'

import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from '@/shared/animation/gsap'
import { FilterTabs } from '@/shared/components/ui/FilterTabs'
import { GlowList, glowStyles } from '@/shared/components/ui/GlowList'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { cx } from '@/shared/lib/cx'
import { externalLinkProps } from '@/shared/lib/externalLink'
import { keepWhole } from '@/shared/lib/keepWhole'
import { categories, labels, projects, title } from '../../data/content'
import type { CategoryId, Project } from '../../portfolio.types'
import { CaseDrawer } from '../CaseDrawer'
import { BrowserWindow, Picture, Shot } from '../ProjectFrame'
import styles from './Showcase.module.css'

type Filter = CategoryId | 'all'

/** A card has to stay in the middle of a touch screen this long, so flicking past loads nothing. */
const SETTLE = 600

/** The filter and the grid of projects; each opens in a drawer. */
export function Showcase() {
  const panelRef = useRef<HTMLDivElement>(null)
  const [filter, setFilter] = useState<Filter>('all')
  const [open, setOpen] = useState<number>()
  // The cards that may glide, and so need their whole page
  const [wanted, setWanted] = useState<ReadonlySet<string>>(new Set())

  const want = (slug: string) => {
    // Without movement there is no glide, and the top of the page is all that shows
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return
    setWanted(slugs => (slugs.has(slug) ? slugs : new Set(slugs).add(slug)))
  }

  const inFilter = (project: Project, id: Filter) => id === 'all' || project.category === id
  const shown = projects.filter(project => inFilter(project, filter))
  const tabs = [{ id: 'all' as Filter, label: labels.all }, ...categories].map(tab => ({
    ...tab,
    count: projects.filter(project => inFilter(project, tab.id)).length,
  }))

  // The page has a new height, so the entrances start at new places
  useEffect(() => ScrollTrigger.refresh(), [filter])

  // Touch screens have no hover: the card crossing the middle of the screen does what a hovered one does
  useEffect(() => {
    const panel = panelRef.current
    if (!panel) return

    const cards = Array.from(panel.querySelectorAll<HTMLElement>('[data-motion="card"]'))
    const timers = new Map<Element, number>()
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(({ target, isIntersecting }) => {
          target.toggleAttribute('data-active', isIntersecting)
          window.clearTimeout(timers.get(target))
          const { slug } = (target as HTMLElement).dataset
          if (isIntersecting && slug) timers.set(target, window.setTimeout(() => want(slug), SETTLE))
        })
      },
      // A line across the middle of the screen
      { rootMargin: '-50% 0px -50% 0px' },
    )

    const touch = window.matchMedia('(hover: none)')
    const stop = () => {
      observer.disconnect()
      timers.forEach(timer => window.clearTimeout(timer))
      cards.forEach(card => card.removeAttribute('data-active'))
    }
    // Follows a change too, such as a browser switched to its phone view without reloading
    const update = () => {
      stop()
      if (touch.matches) cards.forEach(card => observer.observe(card))
    }

    update()
    touch.addEventListener('change', update)
    return () => {
      touch.removeEventListener('change', update)
      stop()
    }
  }, [filter])

  return (
    <RevealSection className={styles.section} aria-label={title} upWhenNarrow>
      <div className="wrap">
        {/* Without JavaScript every project is shown, with its link and nothing to click that cannot work */}
        <noscript>
          <style>{`[role="tablist"], [data-cue] { display: none !important; } [data-open]::after { display: none; }`}</style>
        </noscript>
        <FilterTabs label={labels.filter} idBase="work" tabs={tabs} active={filter} onChange={id => setFilter(id as Filter)} scroll />
        <p className={styles.result} aria-live="polite">
          Showing {shown.length} {shown.length === 1 ? 'project' : 'projects'}
        </p>

        <div ref={panelRef} id="work-panel" role="tabpanel" aria-labelledby={`work-tab-${filter}`}>
          <h2 className={styles.hidden}>{title}</h2>
          <GlowList className={styles.grid}>
            {projects.map((project, index) => (
              <li
                key={project.slug}
                hidden={!shown.includes(project)}
                data-motion={index % 2 ? 'reveal-right' : 'reveal-left'}
              >
                <ProjectCard
                  project={project}
                  wanted={wanted.has(project.slug)}
                  onWant={() => want(project.slug)}
                  onOpen={() => setOpen(shown.indexOf(project))}
                />
              </li>
            ))}
          </GlowList>
        </div>
      </div>

      {open !== undefined && (
        <CaseDrawer projects={shown} index={open} onIndex={setOpen} onClose={() => setOpen(undefined)} />
      )}
    </RevealSection>
  )
}

interface ProjectCardProps {
  project: Project
  wanted: boolean
  onWant: () => void
  onOpen: () => void
}

function ProjectCard({ project, wanted, onWant, onOpen }: ProjectCardProps) {
  const { slug, name, category, href, description, screens } = project
  // Only then does it glide: before, there is nothing below the top to move to
  const [full, setFull] = useState(false)

  return (
    <article
      className={cx(glowStyles.card, styles.card)}
      data-motion="card"
      data-slug={slug}
      data-full={full || undefined}
      // A finger touching the card to scroll is not a hover
      onPointerEnter={event => event.pointerType === 'mouse' && onWant()}
    >
      <span className={glowStyles.glow} data-motion="glow" aria-hidden="true" />
      <div className={cx(styles.stage, screens && styles.site)}>
        {screens ? (
          <BrowserWindow name={name} className={styles.screen}>
            <Shot project={project} top={!wanted} onLoad={() => wanted && setFull(true)} />
          </BrowserWindow>
        ) : (
          <Picture project={project} />
        )}
        <span className={styles.cue} data-cue aria-hidden="true">
          {labels.details} <ArrowUpRight size={16} />
        </span>
      </div>
      <div className={styles.foot}>
        <div className={styles.words}>
          <p className={styles.category}>{categories.find(({ id }) => id === category)?.label}</p>
          <h3>
            {/* Its ::after covers the card, so a click anywhere opens the details */}
            <button type="button" className={styles.open} data-open aria-haspopup="dialog" onClick={onOpen}>
              {keepWhole(name)}
            </button>
          </h3>
          {description && <p className={styles.description}>{keepWhole(description)}</p>}
        </div>
        {href && (
          <a className={styles.go} href={href} {...externalLinkProps(href)} aria-label={`${labels.visit} ${name}`}>
            <ArrowUpRight size={20} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  )
}
