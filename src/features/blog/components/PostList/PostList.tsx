import { ChevronLeft, ChevronRight } from 'lucide-react'
import { NewsCard } from '@/shared/components/sections/News'
import { LinkTabs } from '@/shared/components/ui/FilterTabs'
import { cx } from '@/shared/lib/cx'
import type { ListedPost } from '../../data/list'
import { listPath } from '../../data/listPath'
import { PostListMotion } from './PostListMotion'
import styles from './PostList.module.css'

interface PostListProps {
  posts: ListedPost[]
  tabs: Parameters<typeof LinkTabs>[0]['tabs']
  category?: string
  page: number
  pages: number
}

/** The categories, one page of articles and the links to the other pages. */
export function PostList({ posts, tabs, category, page, pages }: PostListProps) {
  return (
    <PostListMotion>
      <LinkTabs label="Categories" tabs={tabs} />

      <ul className={styles.grid}>
        {posts.map(post => (
          <li key={post.href} data-motion="card">
            <NewsCard {...post} />
          </li>
        ))}
      </ul>

      {pages > 1 && (
        <nav className={styles.pages} aria-label="Pages">
          <Arrow href={page > 1 ? listPath(category, page - 1) : undefined} label="Previous page" Icon={ChevronLeft} />
          {pageNumbers(page, pages).map((number, i) =>
            number ? (
              <a
                key={number}
                href={listPath(category, number)}
                className={cx(number === page && styles.current)}
                aria-current={number === page ? 'page' : undefined}
                aria-label={`Page ${number}`}
              >
                {number}
              </a>
            ) : (
              <span key={`gap-${i}`} aria-hidden="true">
                …
              </span>
            ),
          )}
          <Arrow href={page < pages ? listPath(category, page + 1) : undefined} label="Next page" Icon={ChevronRight} />
        </nav>
      )}
    </PostListMotion>
  )
}

function Arrow({ href, label, Icon }: { href?: string; label: string; Icon: typeof ChevronLeft }) {
  const icon = <Icon size={18} aria-hidden="true" />
  return href ? (
    <a href={href} aria-label={label}>
      {icon}
    </a>
  ) : (
    <button type="button" disabled aria-label={label}>
      {icon}
    </button>
  )
}

/** The first, the last and the pages around the current one; 0 stands for a gap. */
function pageNumbers(page: number, pages: number): number[] {
  const near = Array.from({ length: pages }, (_, i) => i + 1).filter(n => n === 1 || n === pages || Math.abs(n - page) <= 1)
  return near.flatMap((n, i) => (i && n - near[i - 1] > 1 ? [0, n] : [n]))
}
