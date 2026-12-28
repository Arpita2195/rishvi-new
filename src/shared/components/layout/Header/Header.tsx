'use client'

import { ChevronDown } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Button } from '@/shared/components/ui/Button'
import { headerMenu } from '@/shared/config/navigation'
import { linkHref, pageHref, routes } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { externalLinkProps } from '@/shared/lib/externalLink'
import styles from './Header.module.css'

export function Header() {
  const [open, setOpen] = useState(false)
  const [stuck, setStuck] = useState(false)
  const isHome = usePathname() === routes.home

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
                  {children.map(child => (
                    <a key={child.label} href={linkHref(child.href)} {...externalLinkProps(child.href)}>
                      {child.label}
                    </a>
                  ))}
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
