'use client'

import { ArrowUpRight, Maximize2 } from 'lucide-react'
import { useRef } from 'react'
import { gsap, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { motionTargets } from '@/shared/animation/targets'
import { Drift } from '@/shared/components/ui/Drift'
import { FlowLines } from '@/shared/components/ui/FlowLines'
import { externalLinkProps } from '@/shared/lib/externalLink'
import { keepWhole } from '@/shared/lib/keepWhole'
import { labels } from '../../data/content'
import type { Project } from '../../portfolio.types'
import { BrowserWindow, Phone, Shot } from '../ProjectFrame'
import styles from './Spotlight.module.css'

/** The first project, large on navy: its page scrolls along while the visitor scrolls. */
export function Spotlight({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const root = useRef<HTMLElement>(null)
  const { name, description, tags, href } = project

  useGSAP(
    () => {
      const { one } = motionTargets(root)
      gsap.matchMedia().add(media.motion, () => {
        // The first window is the large one; the phone has its own
        const screen = one('window')
        const shot = screen.querySelector('img')!
        gsap.to(shot, {
          y: () => Math.min(0, screen.clientHeight - shot.offsetHeight),
          ease: 'none',
          scrollTrigger: { trigger: screen, start: 'top 70%', end: 'bottom 20%', scrub: 0.3, invalidateOnRefresh: true },
        })
      })
    },
    { scope: root },
  )

  return (
    <article ref={root} className={styles.spotlight}>
      <FlowLines className={styles.waves} />
      <div className={styles.words} data-motion="reveal-left">
        <p className={styles.label}>{labels.featured}</p>
        <h3>{keepWhole(name)}</h3>
        {description && <p className={styles.description}>{keepWhole(description)}</p>}
        <ul className={styles.tags}>
          {tags.map(tag => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className={styles.actions}>
          <button type="button" className={styles.details} data-cue aria-haspopup="dialog" onClick={onOpen}>
            {labels.details} <Maximize2 size={16} aria-hidden="true" />
          </button>
          {href && (
            <a className={styles.visit} href={href} {...externalLinkProps(href)}>
              {labels.live} <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <div className={styles.media} data-motion="reveal-right">
        <BrowserWindow name={name} className={styles.screen}>
          <Shot project={project} eager />
        </BrowserWindow>
        <div className={styles.phone}>
          <Drift distance={24}>
            <Phone>
              <Shot project={project} device="mobile" />
            </Phone>
          </Drift>
        </div>
      </div>
    </article>
  )
}
