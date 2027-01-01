import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { BlogHero } from './components/BlogHero'
import { PostList } from './components/PostList'
import { getListPage, intro, title } from './data/list'
import { listPath } from './data/listPath'

/** /blog/, a later page of it, or a page of one category. */
export async function BlogPage({ category, page = 1 }: { category?: string; page?: number }) {
  const { posts, categories, tabs, shown, pages, label } = await getListPage(category, page)
  return (
    <>
      {!category && page === 1 ? (
        <BlogHero posts={posts} categories={categories} />
      ) : (
        <Banner title={label ?? title} trail={label ? [{ label: title, href: listPath() }] : undefined} />
      )}
      <RevealSection aria-labelledby="posts-heading">
        <div className="wrap">
          <SectionIntro id="posts-heading" {...intro} centered />
          <PostList posts={shown} tabs={tabs} category={category} page={page} pages={pages} />
        </div>
      </RevealSection>
      <Cta heading="Do You Have a Question About Your Own Shop?" />
    </>
  )
}
