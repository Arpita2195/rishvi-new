import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { News } from '@/shared/components/sections/News'
import { routes } from '@/shared/config/routes'
import { getPosts, postCard, type Post } from '@/shared/lib/content'
import { Article } from './components/Article'
import { Details } from './components/Details'
import { newsIntro } from './data/content'
import { structuredData } from './structuredData'

/** One article: its title area, the text, two other articles and the closing banner. */
export async function ArticlePage({ post }: { post: Post }) {
  // Articles of the same section first, the newest at the front
  const others = (await getPosts())
    .filter(({ href }) => href !== post.href)
    .sort((a, b) => Number(b.section === post.section) - Number(a.section === post.section))
    .slice(0, 2)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(post) }} />
      <Banner title="Blog" titleHref={routes.blog} heading={post.title} label={post.category} picture={post.image}>
        <Details post={post} />
      </Banner>
      <Article post={post} />
      {others.length > 0 && <News intro={newsIntro} items={others.map(postCard)} />}
      <Cta />
    </>
  )
}
