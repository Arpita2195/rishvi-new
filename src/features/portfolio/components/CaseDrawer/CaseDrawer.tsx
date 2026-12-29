'use client'

import { ArrowUpRight, ChevronLeft, ChevronRight, Monitor, Smartphone, X } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Button } from '@/shared/components/ui/Button'
import { pageHref, routes } from '@/shared/config/routes'
import { externalLinkProps } from '@/shared/lib/externalLink'
import { keepWhole } from '@/shared/lib/keepWhole'
import { categories, labels } from '../../data/content'
import type { Project } from '../../portfolio.types'
import { BrowserWindow, Phone, Picture, Shot, type Device } from '../ProjectFrame'
import styles from './CaseDrawer.module.css'

const devices = [
  { id: 'desktop', label: 'Desktop', Icon: Monitor },
  { id: 'mobile', label: 'Phone', Icon: Smartphone },
] as const

interface CaseDrawerProps {
  /** The projects of the chosen filter; the arrows go through them. */
  projects: readonly Project[]
  index: number
  onIndex: (index: number) => void
  onClose: () => void
}

/** One project in a panel from the right. It is only rendered while open. */
export function CaseDrawer({ projects, index, onIndex, onClose }: CaseDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [device, setDevice] = useState<Device>('desktop')
  const project = projects[index]
  const { name, category, href, tags, description, screens } = project

  useEffect(() => {
    const dialog = dialogRef.current
    const opener = document.activeElement
    dialog?.showModal()
    return () => {
      dialog?.close()
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [])

  useEffect(() => {
    dialogRef.current?.scrollTo(0, 0)
  }, [index])

  const step = (by: number) => {
    setDevice('desktop')
    onIndex((index + by + projects.length) % projects.length)
  }

  const onKeyDown = (event: KeyboardEvent) => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (by) step(by)
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.drawer}
      aria-labelledby="drawer-title"
      data-lenis-prevent
      onCancel={onClose}
      onKeyDown={onKeyDown}
      // Only a click on the backdrop has the dialog itself as its target
      onClick={event => event.target === event.currentTarget && onClose()}
    >
      <div className={styles.panel}>
        <div className={styles.head}>
          <p className={styles.category}>{categories.find(({ id }) => id === category)?.label}</p>
          <button type="button" className={styles.round} onClick={onClose} aria-label="Close project">
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <h2 id="drawer-title" className={styles.title}>
          {keepWhole(name)}
        </h2>

        {screens && (
          <div className={styles.devices} role="group" aria-label="Screen size">
            {devices.map(({ id, label, Icon }) => (
              <button key={id} type="button" aria-pressed={device === id} onClick={() => setDevice(id)}>
                <Icon size={16} aria-hidden="true" /> {label}
              </button>
            ))}
          </div>
        )}
        <div className={styles.gallery}>
          {!screens ? (
            <Picture key={project.slug} project={project} />
          ) : device === 'desktop' ? (
            <div key={project.slug} className={styles.browser}>
              <BrowserWindow name={name} className={styles.browserScreen}>
                {/* Scrolls like the page itself; reachable with the keyboard */}
                <div className={styles.page} tabIndex={0} role="region" aria-label={`The page of ${name}`} data-lenis-prevent>
                  <Shot project={project} eager />
                </div>
              </BrowserWindow>
            </div>
          ) : (
            <Phone key={project.slug} className={styles.phone}>
              <div className={styles.phonePage} tabIndex={0} role="region" aria-label={`The page of ${name}`} data-lenis-prevent>
                <Shot project={project} device="mobile" eager />
              </div>
            </Phone>
          )}
        </div>
        {projects.length > 1 && (
          <div className={styles.controls}>
            <button type="button" className={styles.round} onClick={() => step(-1)} aria-label="Previous project">
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <span aria-live="polite">
              {index + 1} / {projects.length}
            </span>
            <button type="button" className={styles.round} onClick={() => step(1)} aria-label="Next project">
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        )}

        {description && <p className={styles.description}>{keepWhole(description)}</p>}
        <ul className={styles.tags}>
          {tags.map(tag => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <div className={styles.actions}>
          <Button href={pageHref(routes.contactUs)}>{labels.discuss}</Button>
          {href && (
            <a className={styles.visit} href={href} {...externalLinkProps(href)}>
              {labels.live}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </dialog>
  )
}
