'use client'

import { ChevronDown } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useEffect, useId, useRef, useState } from 'react'
import { Button } from '@/shared/components/ui/Button'
import { headerMenu, type NavSubItem } from '@/shared/config/navigation'
import { linkHref, pageHref, routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { externalLinkProps } from '@/shared/lib/externalLink'
import styles from './Header.module.css'

function Link({ label, href }: NavSubItem) {
  return (
    <a href={linkHref(href)} {...externalLinkProps(href)}>
      {label}
    </a>
  )
}

/** Where there is a mouse and room for a panel beside the menu; the same width as in the CSS. */
const SIDE_PANEL = '(hover: hover) and (min-width: 1101px)'

/**
 * A menu entry with its own pages: the name opens its page, and its pages show beside the menu
 * under the mouse, or below the name after a tap on the arrow.
 */
interface SubMenuProps {
  item: NavSubItem
  open: boolean
  onShow: () => void
  onScheduleClose: () => void
  onClose: () => void
  onToggle: () => void
}

function SubMenu({ item, open, onShow, onScheduleClose, onClose, onToggle }: SubMenuProps) {
  const [panelTop, setPanelTop] = useState<number>()
  const id = useId()
  const rowRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const hasPanel = () => window.matchMedia(SIDE_PANEL).matches

  const placePanel = () => {
    const row = rowRef.current
    const drop = row?.closest(`.${styles.drop}`)
    if (!row || !drop) return
    const dropRect = drop.getBoundingClientRect()
    const rowTop = row.getBoundingClientRect().top - dropRect.top
    const panelHeight = panelRef.current?.offsetHeight ?? 0
    const maxTop = Math.max(-3, window.innerHeight - dropRect.top - panelHeight - 16)
    setPanelTop(Math.max(-3, Math.min(rowTop - 10, maxTop)))
  }

  useEffect(() => {
    if (!open || !hasPanel()) return
    placePanel()
    const list = rowRef.current?.closest(`.${styles.list}`)
    list?.addEventListener('scroll', placePanel, { passive: true })
    window.addEventListener('resize', placePanel, { passive: true })
    return () => {
      list?.removeEventListener('scroll', placePanel)
      window.removeEventListener('resize', placePanel)
    }
  }, [open])

  return (
    <div
      ref={rowRef}
      onMouseEnter={() => hasPanel() && onShow()}
      // A moment's grace, so the mouse can cross the gap to the panel
      onMouseLeave={() => hasPanel() && onScheduleClose()}
      onBlur={event => {
        if (hasPanel() && !event.currentTarget.contains(event.relatedTarget)) onClose()
      }}
      onKeyDown={event => event.key === 'Escape' && onClose()}
    >
      <div className={styles.subRow}>
        <Link {...item} />
        <button
          type="button"
          className={styles.subToggle}
          // With a mouse the panel is already open from hovering, so a click must not close it
          onClick={() => (hasPanel() ? onShow() : onToggle())}
          aria-expanded={open}
          aria-controls={id}
          aria-label={`${item.label} pages`}
        >
          <ChevronDown size={16} strokeWidth={2.4} aria-hidden="true" />
        </button>
      </div>
      <div
        ref={panelRef}
        id={id}
        className={styles.sub}
        hidden={!open}
        style={panelTop !== undefined ? { top: `${panelTop}px` } : undefined}
        data-lenis-prevent
      >
        {item.children?.map(child => <Link key={child.label} {...child} />)}
      </div>
    </div>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [activeSub, setActiveSub] = useState<string | null>(null)
  const [stuck, setStuck] = useState(false)
  const closingSub = useRef<ReturnType<typeof setTimeout>>(undefined)
  const isHome = usePathname() === routes.home

  const showSub = (key: string) => {
    clearTimeout(closingSub.current)
    setActiveSub(key)
  }

  const scheduleCloseSub = () => {
    clearTimeout(closingSub.current)
    closingSub.current = setTimeout(() => setActiveSub(null), 250)
  }

  const closeSub = () => {
    clearTimeout(closingSub.current)
    setActiveSub(null)
  }

  useEffect(() => () => clearTimeout(closingSub.current), [])

  useEffect(() => {
    const updateHeader = () => setStuck(window.scrollY > 12)
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  return (
    <header className={cx(styles.header, stuck && styles.stuck)}>
      <div className={cx('wrap', styles.bar)}>
        <a href={isHome ? '#top' : routes.home}>
          <img src="/logo.svg" alt="Rishvi Hyper Commerce" width="158" height="53" />
        </a>
        <button
          type="button"
          className={cx(styles.toggle, open && styles.isOpen)}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Menu'}
        >
          <span className={styles.toggleLines} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </button>
        <nav className={cx(styles.nav, open && styles.open)} data-lenis-prevent={open || undefined}>
          {headerMenu.map(({ label, href, children }) => (
            <div className={styles.item} key={label}>
              <a href={linkHref(href)} {...externalLinkProps(href)}>
                {label}
                {children && (
                  <ChevronDown size={13} strokeWidth={2.5} className={styles.navCaret} aria-hidden="true" />
                )}
              </a>
              {children && (
                <div className={styles.drop} data-lenis-prevent>
                  <div className={styles.list}>
                    {children.map(child => {
                      const key = `${label}:${child.label}`
                      return child.children ? (
                        <SubMenu
                          key={key}
                          item={child}
                          open={activeSub === key}
                          onShow={() => showSub(key)}
                          onScheduleClose={scheduleCloseSub}
                          onClose={closeSub}
                          onToggle={() => setActiveSub(current => (current === key ? null : key))}
                        />
                      ) : (
                        <Link key={key} {...child} />
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          ))}
          <Button
            arrow={false}
            className={cx(styles.button, styles.headerSupportBtn)}
            href={pageHref(routes.linnworksTechnicalSupport)}
          >
            Support
          </Button>
        </nav>
      </div>
    </header>
  )
}
