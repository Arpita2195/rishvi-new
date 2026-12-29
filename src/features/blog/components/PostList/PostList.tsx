'use client'

import { ChevronLeft, ChevronRight, ChevronsRight } from 'lucide-react'
import { useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/shared/animation/gsap'
import { media } from '@/shared/animation/media'
import { ENTER, FADE_UP } from '@/shared/animation/presets'
import { motionTargets } from '@/shared/animation/targets'
import { NewsCard } from '@/shared/components/sections/News'
import { FilterTabs } from '@/shared/components/ui/FilterTabs'
import { cx } from '@/shared/lib/cx'
import { externalLinkProps } from '@/shared/lib/externalLink'
import { keepWhole } from '@/shared/lib/keepWhole'
import type { ListedPost } from '../../data/list'
import styles from './PostList.module.css'

const PER_PAGE = 12
const ALL = 'all'

interface PostListProps {
  posts: ListedPost[]
  categories: readonly { id: string; label: string }[]
}

/** The newest article large, then all articles by category, a page at a time. */
export function PostList({ posts, categories }: PostListProps) {
  const root = useRef<HTMLDivElement>(null)
  const [category, setCategory] = useState(ALL)
  const [page, setPage] = useState(1)

  const inCategory = (post: ListedPost, id: string) => id === ALL || post.section === id
  const [latest, ...older] = posts
  // The newest article is already shown large above the tabs
  const found = category === ALL ? older : posts.filter(post => inCategory(post, category))
  const pages = Math.ceil(found.length / PER_PAGE)
  const shown = new Set(found.slice((page - 1) * PER_PAGE, page * PER_PAGE).map(post => post.href))

  const tabs = [{ id: ALL, label: 'All' }, ...categories].map(tab => ({
    ...tab,
    count: posts.filter(post => inCategory(post, tab.id)).length,
  }))

  const choose = (id: string) => {
    setCategory(id)
    setPage(1)
  }

  const turn = (next: number) => {
    setPage(next)
    root.current?.querySelector('[role="tablist"]')?.scrollIntoView({ block: 'start' })
  }

  useGSAP(
    () => {
      const { all } = motionTargets(root)

      gsap.matchMedia().add(media.motion, () => {
        all('card')
          .filter(card => !card.hidden)
          .forEach((card, i) => {
            gsap.from(card, { ...FADE_UP, y: 24, delay: (i % 3) * 0.07, scrollTrigger: { trigger: card, start: ENTER, once: true } })
          })
      })
      // The list has a new height
      ScrollTrigger.refresh()
    },
    { scope: root, dependencies: [category, page], revertOnUpdate: true },
  )

  return (
    <div ref={root}>
      {latest && (
        <a className={styles.latest} href={latest.href} {...externalLinkProps(latest.href)} data-motion="reveal">
          <span className={styles.latestPicture}>
            {latest.picture && (
              <img src={`${latest.picture.src}.webp`} alt="" width={1200} height={675} />
            )}
          </span>
          <span className={styles.latestBody}>
            <span className={styles.date}>{latest.date}</span>
            <h3>{keepWhole(latest.title)}</h3>
            <p>{keepWhole(latest.excerpt)}</p>
            <span className={styles.readmore}>
              READ MORE <ChevronsRight size={15} strokeWidth={2.4} aria-hidden="true" />
            </span>
          </span>
        </a>
      )}

      <FilterTabs label={'Categories'} idBase="posts" tabs={tabs} active={category} onChange={choose} />

      {/* Without JavaScript every article is in the list */}
      <noscript>
        <style>{`[data-motion="card"][hidden] { display: flex !important; }`}</style>
      </noscript>
      <div id="posts-panel" role="tabpanel" aria-labelledby={`posts-tab-${category}`}>
        <ul className={styles.grid}>
          {posts.map(post => (
            <li key={post.href} data-motion="card" hidden={!shown.has(post.href)}>
              <NewsCard {...post} />
            </li>
          ))}
        </ul>
      </div>

      {pages > 1 && (
        <nav className={styles.pages} aria-label="Pages">
          <button type="button" onClick={() => turn(page - 1)} disabled={page === 1} aria-label="Previous page">
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          {pageNumbers(page, pages).map((number, i) =>
            number ? (
              <button
                key={number}
                type="button"
                className={cx(number === page && styles.current)}
                aria-current={number === page ? 'page' : undefined}
                aria-label={`Page ${number}`}
                onClick={() => turn(number)}
              >
                {number}
              </button>
            ) : (
              <span key={`gap-${i}`} aria-hidden="true">
                …
              </span>
            ),
          )}
          <button type="button" onClick={() => turn(page + 1)} disabled={page === pages} aria-label="Next page">
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </nav>
      )}
    </div>
  )
}

/** The first, the last and the pages around the current one; 0 stands for a gap. */
function pageNumbers(page: number, pages: number): number[] {
  const near = Array.from({ length: pages }, (_, i) => i + 1).filter(n => n === 1 || n === pages || Math.abs(n - page) <= 1)
  return near.flatMap((n, i) => (i && n - near[i - 1] > 1 ? [0, n] : [n]))
}
