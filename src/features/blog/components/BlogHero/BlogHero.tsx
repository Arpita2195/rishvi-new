import { ChevronRight } from 'lucide-react'
import { FlowLines } from '@/shared/components/ui/FlowLines'
import { Photo } from '@/shared/components/ui/Photo'
import { pageHref, routes } from '@/shared/config/routes'
import { externalLinkProps } from '@/shared/lib/externalLink'
import { keepWhole } from '@/shared/lib/keepWhole'
import { hero, title, type ListedPost } from '../../data/list'
import { topicId } from '../../data/topicId'
import { BlogHeroMotion } from './BlogHeroMotion'
import styles from './BlogHero.module.css'

interface BlogHeroProps {
  /** All articles, newest first. */
  posts: readonly ListedPost[]
  categories: readonly { id: string; label: string }[]
}

/** The top of the Blogs page: what it covers, its topics and the latest articles as a stack of cards. */
export function BlogHero({ posts, categories }: BlogHeroProps) {
  const [front, ...behind] = posts.slice(0, 3)

  return (
    <section className={styles.section} aria-labelledby="page-heading">
      <FlowLines className={styles.waves} />
      <div className={`wrap ${styles.split}`}>
        <div>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <a href={pageHref(routes.home)}>Home</a>
            <ChevronRight size={15} aria-hidden="true" />
            <span aria-current="page">{title}</span>
          </nav>
          <p className={`pill ${styles.kicker}`}>{keepWhole(hero.kicker)}</p>
          <h1 id="page-heading" className={styles.heading}>
            {title}
          </h1>
          <p className={styles.lead}>{keepWhole(hero.lead)}</p>
          <ul className={styles.topics} aria-label={hero.topicsLabel}>
            {categories.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${topicId(id)}`}>{keepWhole(label)}</a>
              </li>
            ))}
          </ul>
        </div>

        {front && (
          <BlogHeroMotion className={styles.stack}>
            {behind.map((post, i) => (
              <div key={post.href} className={styles.back} data-motion={i ? 'back-right' : 'back-left'} aria-hidden="true">
                <div className={`${styles.leaf} ${i ? styles.right : styles.left}`}>
                  <Picture post={post} alt="" />
                </div>
              </div>
            ))}
            <div className={styles.front} data-motion="front">
              <a className={styles.card} href={front.href} {...externalLinkProps(front.href)}>
                <Picture post={front} alt={front.picture?.alt ?? ''} />
                <span className={styles.body}>
                  <span className={`pill ${styles.category}`}>{keepWhole(front.category)}</span>
                  <span className={styles.title}>{keepWhole(front.title)}</span>
                  <span className={styles.date}>{front.date}</span>
                </span>
              </a>
              <p className={styles.badge}>
                {posts.length} {posts.length === 1 ? 'article' : 'articles'}
              </p>
            </div>
          </BlogHeroMotion>
        )}
      </div>
    </section>
  )
}

function Picture({ post, alt }: { post: ListedPost; alt: string }) {
  if (!post.picture) return <span className={styles.noPicture} />
  return <Photo src={post.picture.src} alt={alt} width={1200} height={675} loading="eager" imgClassName={styles.picture} />
}
