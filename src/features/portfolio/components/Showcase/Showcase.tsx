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
import { Spotlight } from '../Spotlight'
import styles from './Showcase.module.css'

type Filter = CategoryId | 'all'

const [spotlight, ...others] = projects

/** The filter, the large first project and the grid of the rest; each opens in a drawer. */
export function Showcase() {
  const panelRef = useRef<HTMLDivElement>(null)
  const [filter, setFilter] = useState<Filter>('all')
  const [open, setOpen] = useState<number>()

  const inFilter = (project: Project, id: Filter) => id === 'all' || project.category === id
  const shown = projects.filter(project => inFilter(project, filter))
  const grid = shown.filter(project => project !== spotlight)
  const tabs = [{ id: 'all' as Filter, label: labels.all }, ...categories].map(tab => ({
    ...tab,
    count: projects.filter(project => inFilter(project, tab.id)).length,
  }))
  const show = (project: Project) => setOpen(shown.indexOf(project))

  // The page has a new height, so the entrances start at new places
  useEffect(() => ScrollTrigger.refresh(), [filter])

  // Touch screens have no hover: the card crossing the middle of the screen does what a hovered one does
  useEffect(() => {
    const panel = panelRef.current
    if (!panel || !window.matchMedia('(hover: none)').matches) return

    const cards = Array.from(panel.querySelectorAll<HTMLElement>('[data-motion="card"]'))
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(({ target, isIntersecting }) => target.toggleAttribute('data-active', isIntersecting))
      },
      // A line across the middle of the screen
      { rootMargin: '-50% 0px -50% 0px' },
    )

    cards.forEach(card => observer.observe(card))
    return () => {
      observer.disconnect()
      cards.forEach(card => card.removeAttribute('data-active'))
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
          <div hidden={!shown.includes(spotlight)}>
            <Spotlight project={spotlight} onOpen={() => show(spotlight)} />
          </div>
          <GlowList className={styles.grid}>
            {others.map(project => {
              const position = grid.indexOf(project)
              return (
                <li
                  key={project.slug}
                  // A last card without a partner takes the whole row
                  className={cx(position === grid.length - 1 && grid.length % 2 === 1 && styles.wide)}
                  hidden={position === -1}
                  data-motion={others.indexOf(project) % 2 ? 'reveal-right' : 'reveal-left'}
                >
                  <ProjectCard project={project} onOpen={() => show(project)} />
                </li>
              )
            })}
          </GlowList>
        </div>
      </div>

      {open !== undefined && (
        <CaseDrawer projects={shown} index={open} onIndex={setOpen} onClose={() => setOpen(undefined)} />
      )}
    </RevealSection>
  )
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const { name, category, href, description, screens } = project

  return (
    <article className={cx(glowStyles.card, styles.card)} data-motion="card">
      <span className={glowStyles.glow} data-motion="glow" aria-hidden="true" />
      <div className={cx(styles.stage, screens && styles.site)}>
        {screens ? (
          <BrowserWindow name={name} className={styles.screen}>
            <Shot project={project} />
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
