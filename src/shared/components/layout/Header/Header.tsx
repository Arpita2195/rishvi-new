'use client'

import { usePathname } from 'next/navigation'
import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from 'react'
import { Button } from '@/shared/components/ui/Button'
import { headerMenu, type NavItem, type NavLink, type NavSubItem } from '@/shared/config/navigation'
import { linkHref, pageHref, routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { externalLinkProps } from '@/shared/lib/externalLink'
import styles from './Header.module.css'
import { MenuDrawing } from './drawings'
import { iconOf } from './icons'
import { notes } from './menu'
import { SlidingTab } from './SlidingTab'

/** Where the menu is a bar with dropdowns, not a drawer; the same width as in the CSS. */
const DESKTOP = '(min-width: 1101px)'

const watchDesktop = (onChange: () => void) => {
  const query = window.matchMedia(DESKTOP)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

const never = () => () => {}

const isMouse = (event: PointerEvent) => event.pointerType === 'mouse'

/** The small arrow of an entry with pages under it. */
function Caret({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 10 6" width="9" height="6" aria-hidden="true" focusable="false">
      <path d="M1 1h8L5 5z" fill="currentColor" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  )
}

function SectionIcon({ href }: { href?: NavLink['href'] }) {
  const Icon = iconOf(href)
  return Icon ? <Icon className={styles.sectionIcon} size={18} strokeWidth={1.8} aria-hidden="true" /> : null
}

function Link({ label, href, path, icon }: NavLink & { path: string; icon?: boolean }) {
  return (
    <a
      className={cx(styles.link, icon && styles.withIcon)}
      href={linkHref(href)}
      aria-current={href === path ? 'page' : undefined}
      {...externalLinkProps(href)}
    >
      {icon && <SectionIcon href={href} />}
      <span className={styles.linkText}>
        <span className={styles.name}>{label}</span>
        {notes[href] && <span className={styles.note}>{notes[href]}</span>}
      </span>
    </a>
  )
}

/** Whether the page with this path is the entry itself or one of the pages under it. */
const holds = ({ href, children }: NavItem | NavSubItem, path: string): boolean =>
  href === path || Boolean(children?.some(child => holds(child, path)))

/**
 * An entry with its own pages. The name opens its page. In the mega menu, pointing at the row or
 * pressing its arrow shows its pages beside the list; in the drawer the arrow unfolds them.
 */
interface GroupProps {
  /** Without an address the entry only gathers links, and the drawer lists them as they are. */
  item: Omit<NavSubItem, 'href'> & { href?: NavSubItem['href'] }
  /** The page that is open now. */
  path: string
  /** Its pages have icons too. */
  pageIcons: boolean
  /** Its pages show beside the list of the mega menu. */
  active: boolean
  /** Its pages show below its name in the drawer. */
  unfolded: boolean
  expanded: boolean
  onToggle: () => void
  onPoint: () => void
  onPointEnd: () => void
  /** Its drawing in the drawer; on a desktop the mega menu has one for all entries. */
  drawing?: ReactNode
}

function Group({ item, path, pageIcons, active, unfolded, expanded, onToggle, onPoint, onPointEnd, drawing }: GroupProps) {
  const id = useId()
  const { label, href, children = [] } = item

  return (
    <div className={cx(styles.group, !href && styles.loose)}>
      <div
        className={cx(styles.row, active && styles.active, href && holds({ ...item, href }, path) && styles.here)}
        onPointerEnter={event => isMouse(event) && onPoint()}
        onPointerLeave={onPointEnd}
        data-row
        data-picked={active || undefined}
      >
        {href && (
          <a
            className={styles.groupLink}
            href={linkHref(href)}
            aria-current={href === path ? 'page' : undefined}
            {...externalLinkProps(href)}
          >
            <SectionIcon href={href} />
            {label}
          </a>
        )}
        <button
          type="button"
          className={styles.groupToggle}
          onClick={onToggle}
          aria-expanded={expanded}
          aria-controls={id}
          aria-label={`${label} pages`}
        >
          <span className={styles.groupName}>
            {!href && <SectionIcon />}
            {label}
          </span>
          <Caret className={styles.groupCaret} />
        </button>
      </div>
      <div
        id={id}
        className={cx(styles.pages, active && styles.active, unfolded && styles.unfolded)}
      >
        <div className={styles.pagesHead}>
          <span className={styles.title}>{label}</span>
          {href && (
            <a className={styles.viewAll} href={linkHref(href)} {...externalLinkProps(href)}>
              View all {label} <span aria-hidden="true">→</span>
            </a>
          )}
        </div>
        {drawing && <div className={styles.art}>{drawing}</div>}
        <div className={styles.pagesList}>
          {children.map(child => (
            <Link key={child.label} {...child} path={path} icon={pageIcons} />
          ))}
        </div>
      </div>
    </div>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  /** The dropdown that is open on a desktop. */
  const [menu, setMenu] = useState<string | null>(null)
  /** The entry picked in the mega menu; the first one, or that of this page, when none is. */
  const [picked, setPicked] = useState<string | null>(null)
  /** The entry unfolded in the drawer. */
  const [unfolded, setUnfolded] = useState<string | null>(null)
  const [stuck, setStuck] = useState(false)
  const desktop = useSyncExternalStore(watchDesktop, () => window.matchMedia(DESKTOP).matches, () => true)
  /** Without JavaScript the dropdowns open by CSS alone. */
  const ready = useSyncExternalStore(never, () => true, () => false)
  const headerRef = useRef<HTMLElement>(null)
  const menuTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const pickTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const pointer = useRef('')
  const id = useId()
  const pathname = usePathname()
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`
  const isHome = path === routes.home

  const showMenu = (label: string) => {
    clearTimeout(menuTimer.current)
    if (menu !== label) setPicked(null)
    setMenu(label)
  }

  const closeMenu = () => {
    clearTimeout(menuTimer.current)
    clearTimeout(pickTimer.current)
    setMenu(null)
    setPicked(null)
  }

  // The mouse may only be crossing an entry on its way to an open panel, so both wait a moment
  const pointAtMenu = (label: string) => {
    clearTimeout(menuTimer.current)
    if (menu !== label) menuTimer.current = setTimeout(() => showMenu(label), menu ? 120 : 60)
  }

  const leaveMenu = (item: HTMLElement) => {
    clearTimeout(menuTimer.current)
    // It stays open for someone who is going through it with the keyboard
    if (!item.querySelector(':focus-visible')) menuTimer.current = setTimeout(closeMenu, 250)
  }

  const pointAtGroup = (key: string) => {
    clearTimeout(pickTimer.current)
    pickTimer.current = setTimeout(() => setPicked(key), 140)
  }

  const endPointing = () => clearTimeout(pickTimer.current)

  useEffect(
    () => () => {
      clearTimeout(menuTimer.current)
      clearTimeout(pickTimer.current)
    },
    [],
  )

  useEffect(() => {
    if (!menu) return
    const item = headerRef.current?.querySelector(`[data-menu="${menu}"]`)
    const close = () => {
      clearTimeout(menuTimer.current)
      setMenu(null)
      setPicked(null)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      // Back to the arrow, as the link in focus disappears with its panel
      if (item?.contains(document.activeElement)) item.querySelector('button')?.focus()
      close()
    }
    const onPress = (event: Event) => {
      if (!item?.contains(event.target as Node)) close()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPress)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPress)
    }
  }, [menu])

  // The drawer on small screens opens with the group of the current page already unfolded
  const toggleDrawer = () => {
    if (!open) {
      const current = headerMenu
        .flatMap(({ label, children = [] }) => children.map(child => ({ key: `${label}:${child.label}`, child })))
        .find(({ child }) => child.children && holds(child, path))
      if (current) setUnfolded(current.key)
    }
    setOpen(!open)
  }

  useEffect(() => {
    let frame = 0
    const updateHeader = () => {
      frame = 0
      setStuck(window.scrollY > 12)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateHeader)
    }
    updateHeader()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const dropdown = ({ label, children = [], layout }: NavItem) => {
    const groups = children.filter(child => child.children)
    const links = children.filter(child => !child.children && !child.featured)
    const featured = children.filter(child => child.featured)
    const entries: GroupProps['item'][] =
      layout === 'mega' ? [...groups, { label: 'Apps & Services', children: links }] : groups
    const current = entries.find(entry => entry.children?.some(child => holds(child, path)) || entry.href === path)
    const shown = entries.some(entry => `${label}:${entry.label}` === picked)
      ? picked
      : `${label}:${(current ?? entries[0])?.label}`

    return (
      <div className={styles.menu} style={{ '--groups': entries.length } as CSSProperties}>
        {layout === 'mega' && <SlidingTab picked={shown ?? ''} open={menu === label} />}
        {entries.map(group => {
          const key = `${label}:${group.label}`
          const active = layout === 'mega' && key === shown
          return (
            <Group
              key={key}
              item={group}
              path={path}
              pageIcons
              active={active}
              unfolded={unfolded === key}
              expanded={desktop ? active : unfolded === key}
              onToggle={() => {
                if (!desktop) return setUnfolded(value => (value === key ? null : key))
                endPointing()
                setPicked(key)
              }}
              onPoint={() => pointAtGroup(key)}
              onPointEnd={endPointing}
              drawing={
                // The entry without a page is always unfolded
                layout === 'mega' && !desktop && (unfolded === key || !group.href) ? (
                  <MenuDrawing href={group.href} />
                ) : null
              }
            />
          )
        })}
        {layout === 'mega' && desktop && (
          <div className={styles.art}>
            <MenuDrawing href={entries.find(entry => `${label}:${entry.label}` === shown)?.href} />
          </div>
        )}
        {layout !== 'mega' && links.length > 0 && (
          <div className={styles.links}>
            {layout === 'columns' && (
              <span className={styles.heading}>
                <SectionIcon />
                Core {label}
              </span>
            )}
            {links.map(child => <Link key={child.label} {...child} path={path} icon />)}
          </div>
        )}
        {featured.length > 0 && (
          <div className={styles.strip}>
            {featured.map(child => <Link key={child.label} {...child} path={path} icon />)}
          </div>
        )}
      </div>
    )
  }

  return (
    <header ref={headerRef} className={cx(styles.header, stuck && styles.stuck)} data-ready={ready || undefined}>
      <div className={cx('wrap', styles.bar)}>
        <a href={isHome ? '#top' : routes.home}>
          <img src="/logo.svg" alt="Rishvi Hyper Commerce" width="158" height="53" />
        </a>
        <button
          type="button"
          className={cx(styles.toggle, open && styles.isOpen)}
          onClick={toggleDrawer}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Menu'}
        >
          <span className={styles.toggleLines} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </button>
        <nav
          className={cx(styles.nav, open && styles.open)}
          aria-label="Primary"
          data-lenis-prevent={open || undefined}
        >
          {headerMenu.map((item, index) => {
            const { label, href, children, layout = 'list' } = item
            const dropId = `${id}-${index}`
            return (
              <div
                className={cx(
                  styles.item,
                  styles[layout],
                  holds(item, path) && styles.current,
                  menu === label && styles.opened,
                )}
                key={label}
                data-menu={label}
                onPointerEnter={event => {
                  pointer.current = event.pointerType
                  if (children && desktop && isMouse(event)) pointAtMenu(label)
                }}
                onPointerDown={event => (pointer.current = event.pointerType)}
                onPointerLeave={event => children && desktop && isMouse(event) && leaveMenu(event.currentTarget)}
                onBlur={event => {
                  const next = event.relatedTarget
                  if (menu === label && next && !event.currentTarget.contains(next)) closeMenu()
                }}
              >
                <a
                  className={styles.top}
                  href={linkHref(href)}
                  aria-current={href === path ? 'page' : undefined}
                  {...externalLinkProps(href)}
                >
                  {label}
                  {children && <Caret className={styles.drawerCaret} />}
                </a>
                {children && (
                  <>
                    <button
                      type="button"
                      className={styles.menuToggle}
                      // The mouse has already opened it by pointing, so its click must not close it
                      onClick={event => {
                        const clickedByMouse = pointer.current === 'mouse' && event.detail > 0
                        if (menu === label && !clickedByMouse) closeMenu()
                        else showMenu(label)
                      }}
                      aria-expanded={menu === label}
                      aria-controls={dropId}
                      aria-label={`${label} menu`}
                    >
                      <Caret />
                    </button>
                    <div id={dropId} className={styles.drop} data-lenis-prevent={desktop || undefined}>
                      {dropdown(item)}
                    </div>
                  </>
                )}
              </div>
            )
          })}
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
