'use client'

import {
  ArrowRight,
  Bot,
  Boxes,
  CalendarClock,
  ChevronDown,
  MessageCircleQuestionMark,
  PackageCheck,
  Plug,
  Split,
  Store,
  type LucideIcon,
} from 'lucide-react'
import type { MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { pageHref } from '@/shared/config/routes'
import { cx } from '@/shared/lib/cx'
import { keepWhole } from '@/shared/lib/keepWhole'
import { products } from '../../data/products'
import type { ProductIcon } from '../../home.types'
import { useTurns } from '../../useTurns'
import { ProductPicture } from './ProductPicture'
import styles from './Products.module.css'

const ICONS: Record<ProductIcon, LucideIcon> = {
  stock: Boxes,
  question: MessageCircleQuestionMark,
  parcel: PackageCheck,
  till: Store,
  agent: Bot,
  plug: Plug,
  split: Split,
  calendar: CalendarClock,
}

/** On wide screens the products stand side by side and the open one slides out; on small screens they lie below each other. */
export function ProductShelf() {
  const { root, active, seen, plays, next, choose } = useTurns(products.length)

  // Below each other, a product that closes further up would move the chosen one off the screen
  const open = (index: number) => (event: MouseEvent<HTMLButtonElement>) => {
    const button = event.currentTarget
    const before = button.getBoundingClientRect().top
    flushSync(() => choose(index))
    const moved = button.getBoundingClientRect().top - before
    if (Math.abs(moved) > 1) window.scrollBy({ top: moved, behavior: 'instant' })
  }

  return (
    <div ref={root} className={cx(styles.shelf, plays && styles.plays)} data-motion="stage">
      <div className={styles.boxes}>
        {products.map(({ id, title, tag, description, href, icon, picture }, i) => {
          const Icon = ICONS[icon]
          return (
            <article key={id} className={cx(styles.box, i === active && styles.open)}>
              <h3 className={styles.heading}>
                <button
                  type="button"
                  id={`product-button-${id}`}
                  className={styles.spine}
                  aria-expanded={i === active}
                  aria-controls={`product-${id}`}
                  onClick={open(i)}
                >
                  <span className={styles.icon}>
                    <Icon size={22} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <span className={styles.title}>{title}</span>
                  <ChevronDown className={styles.chevron} size={20} aria-hidden="true" />
                  {/* Its line fills while the product is shown; then the next one comes */}
                  {i === active && <i className={styles.time} onAnimationEnd={next} aria-hidden="true" />}
                </button>
              </h3>
              <div id={`product-${id}`} className={styles.panel} role="region" aria-labelledby={`product-button-${id}`}>
                <div className={styles.inside}>
                  <ProductPicture picture={picture} eager={seen} />
                  <div className={styles.body}>
                    <div>
                      <span className={styles.tag}>{tag}</span>
                      <p>{keepWhole(description)}</p>
                    </div>
                    <a className={styles.link} href={pageHref(href)} aria-label={`Explore ${title}`}>
                      Explore Product
                      <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
