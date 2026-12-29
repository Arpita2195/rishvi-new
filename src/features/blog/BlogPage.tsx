import { Banner } from '@/shared/components/sections/Banner'
import { Cta } from '@/shared/components/sections/Cta'
import { RevealSection } from '@/shared/components/ui/RevealSection'
import { SectionIntro } from '@/shared/components/ui/SectionIntro'
import { PagesScene } from './components/PagesScene'
import { PostList } from './components/PostList'
import { getBlogList, intro, title } from './data/list'

export async function BlogPage() {
  const { posts, categories } = await getBlogList()
  return (
    <>
      <Banner title={title} drawing={<PagesScene />} />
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
