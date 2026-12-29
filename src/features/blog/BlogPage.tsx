import { Cta } from '@/shared/components/sections/Cta'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { BlogHero } from './components/BlogHero'
import { PostList } from './components/PostList'
import { getBlogList, intro } from './data/list'

export async function BlogPage() {
  const { posts, categories } = await getBlogList()
  return (
    <>
      <BlogHero posts={posts} categories={categories} />
      <RevealSection aria-labelledby="posts-heading">
        <div className="wrap">
          <SectionIntro id="posts-heading" {...intro} centered />
          <PostList posts={posts} categories={categories} />
        </div>
      </RevealSection>
      <Cta />
    </>
  )
}
