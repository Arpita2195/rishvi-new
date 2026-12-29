'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { Button } from '@/shared/components/ui/Button'
import { headerMenu, type NavItem, type NavSubItem } from '@/shared/config/navigation'
import { linkHref, pageHref, routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { externalLinkProps } from '@/shared/lib/externalLink'
import styles from './Header.module.css'

/** The small filled arrow of an entry with pages under it. */
function Caret({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 10 6" width="9" height="6" aria-hidden="true" focusable="false">
      <path d="M1 1h8L5 5z" fill="currentColor" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  )
}

function Link({ label, href, path }: NavSubItem & { path: string }) {
  return (
    <a href={linkHref(href)} aria-current={href === path ? 'page' : undefined} {...externalLinkProps(href)}>
      {label}
    </a>
  )
}

/** Whether the page with this path is the entry itself or one of the pages under it. */
const holds = ({ href, children }: NavItem | NavSubItem, path: string): boolean =>
  href === path || Boolean(children?.some(child => holds(child, path)))

/** Where there is a mouse and room for a panel beside the menu; the same width as in the CSS. */
const SIDE_PANEL = '(hover: hover) and (min-width: 1101px)'

/**
 * A menu entry with its own pages: the name opens its page, and its pages show beside the menu
 * under the mouse, or below the name after a tap on the arrow.
 */
interface SubMenuProps {
  item: NavSubItem
  /** The page that is open now. */
  path: string
  open: boolean
  onShow: () => void
  onScheduleClose: () => void
  onClose: () => void
  onToggle: () => void
}

function SubMenu({ item, path, open, onShow, onScheduleClose, onClose, onToggle }: SubMenuProps) {
  const [panel, setPanel] = useState<{ top: number; flip: boolean }>()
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
    const maxTop = Math.max(0, window.innerHeight - dropRect.top - panelHeight - 16)
    setPanel({
      top: Math.max(0, Math.min(rowTop, maxTop)),
      // On the other side when the window has no room for it
      flip: dropRect.right + (panelRef.current?.offsetWidth ?? 0) > window.innerWidth - 8,
    })
  }

  // Before the panel is painted, so that it never shows in its old place
  useLayoutEffect(() => {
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
      onKeyDown={event => {
        if (event.key !== 'Escape' || !open) return
        // Back to the arrow, as the page in focus disappears with its panel
        rowRef.current?.querySelector('button')?.focus()
        onClose()
      }}
    >
      <div className={cx(styles.subRow, open && styles.subOpen, holds(item, path) && styles.here)}>
        <Link {...item} path={path} />
        <button
          type="button"
          className={styles.subToggle}
          // With a mouse the panel is already open from hovering, so a click must not close it
          onClick={() => (hasPanel() ? onShow() : onToggle())}
          aria-expanded={open}
          aria-controls={id}
          aria-label={`${item.label} pages`}
        >
          <Caret />
        </button>
      </div>
      <div
        ref={panelRef}
        id={id}
        className={cx(styles.sub, open && styles.subShown, panel?.flip && styles.flip)}
        style={panel && { top: `${panel.top}px` }}
        data-lenis-prevent
      >
        {item.children?.map(child => <Link key={child.label} {...child} path={path} />)}
      </div>
    </div>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [activeSub, setActiveSub] = useState<string | null>(null)
  /** The entry whose dropdown was closed with Escape; it opens again after the mouse or the focus has left. */
  const [dismissed, setDismissed] = useState<string | null>(null)
  const [stuck, setStuck] = useState(false)
  const subTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const pathname = usePathname()
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`
  const isHome = path === routes.home

  const showSub = (key: string) => {
    clearTimeout(subTimer.current)
    // The mouse may only be crossing this row on its way to the open panel
    if (activeSub && activeSub !== key) subTimer.current = setTimeout(() => setActiveSub(key), 120)
    else setActiveSub(key)
  }

  const scheduleCloseSub = () => {
    clearTimeout(subTimer.current)
    subTimer.current = setTimeout(() => setActiveSub(null), 250)
  }

  const closeSub = () => {
    clearTimeout(subTimer.current)
    setActiveSub(null)
  }

  useEffect(() => () => clearTimeout(subTimer.current), [])

  // The menu on small screens opens with the group of the current page already unfolded
  const toggleMenu = () => {
    if (!open) {
      const current = headerMenu
        .flatMap(({ label, children = [] }) => children.map(child => ({ key: `${label}:${child.label}`, child })))
        .find(({ child }) => child.children && holds(child, path))
      if (current) showSub(current.key)
    }
    setOpen(!open)
  }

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
          onClick={toggleMenu}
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
            <div
              className={cx(
                styles.item,
                holds({ label, href, children }, path) && styles.current,
                dismissed === label && styles.dismissed,
              )}
              key={label}
              onKeyDown={event => {
                if (event.key !== 'Escape' || activeSub) return
                event.currentTarget.querySelector('a')?.focus()
                setDismissed(label)
              }}
              onMouseLeave={() => setDismissed(null)}
              onBlur={event => !event.currentTarget.contains(event.relatedTarget) && setDismissed(null)}
            >
              <a href={linkHref(href)} aria-current={href === path ? 'page' : undefined} {...externalLinkProps(href)}>
                {label}
                {children && <Caret className={styles.navCaret} />}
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
                          path={path}
                          open={activeSub === key}
                          onShow={() => showSub(key)}
                          onScheduleClose={scheduleCloseSub}
                          onClose={closeSub}
                          onToggle={() => setActiveSub(current => (current === key ? null : key))}
                        />
                      ) : (
                        <Link key={key} {...child} path={path} />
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
